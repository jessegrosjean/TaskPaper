//
//  AutomationClient.swift
//  taskpaper
//

import Darwin
import Foundation

/// A JSON-RPC connection to the running app's automation socket.
final class AutomationClient {
    private let fd: Int32
    private var nextID = 1
    private var buffer = Data()

    /// Throws when the app isn't listening.
    init(bundleIdentifier: String) throws {
        var lastError = "no socket"
        for path in AutomationProtocol.candidateSocketPaths(bundleIdentifier: bundleIdentifier) {
            guard FileManager.default.fileExists(atPath: path), var address = AutomationProtocol.socketAddress(path) else {
                continue
            }
            let fd = socket(AF_UNIX, SOCK_STREAM, 0)
            guard fd >= 0 else {
                break
            }
            var noSigPipe: Int32 = 1
            setsockopt(fd, SOL_SOCKET, SO_NOSIGPIPE, &noSigPipe, socklen_t(MemoryLayout<Int32>.size))
            let connected = withUnsafePointer(to: &address) {
                $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
                    connect(fd, $0, socklen_t(MemoryLayout<sockaddr_un>.size))
                }
            }
            if connected == 0 {
                self.fd = fd
                return
            }
            lastError = String(cString: strerror(errno))
            close(fd)
        }
        throw CLIError.message("TaskPaper isn't running (\(lastError))")
    }

    deinit {
        close(fd)
    }

    func call(method: String, params: [String: Any]) throws -> Any {
        let id = nextID
        nextID += 1
        var request = try JSONSerialization.data(withJSONObject: ["jsonrpc": "2.0", "id": id, "method": method, "params": params])
        request.append(0x0A)
        try write(request)

        let line = try readLine()
        guard let response = (try? JSONSerialization.jsonObject(with: line)) as? [String: Any] else {
            throw CLIError.message("TaskPaper sent a malformed response")
        }
        if let error = response["error"] as? [String: Any] {
            throw CLIError.failure(AutomationFailure(json: error))
        }
        return response["result"] ?? NSNull()
    }

    private func write(_ data: Data) throws {
        try data.withUnsafeBytes { raw in
            var offset = 0
            while offset < raw.count {
                let written = Darwin.write(fd, raw.baseAddress! + offset, raw.count - offset)
                if written < 0 {
                    if errno == EINTR {
                        continue
                    }
                    throw refusedOr("write failed: \(String(cString: strerror(errno)))")
                }
                offset += written
            }
        }
    }

    private func readLine() throws -> Data {
        var chunk = [UInt8](repeating: 0, count: 65536)
        while true {
            if let newline = buffer.firstIndex(of: 0x0A) {
                let line = Data(buffer[buffer.startIndex ..< newline])
                buffer.removeSubrange(buffer.startIndex ... newline)
                return line
            }
            let count = read(fd, &chunk, chunk.count)
            if count > 0 {
                buffer.append(contentsOf: chunk[0 ..< count])
            } else if count < 0 && errno == EINTR {
                continue
            } else {
                throw refusedOr(count == 0 ? "connection closed" : String(cString: strerror(errno)))
            }
        }
    }

    // The app closes connections from processes other than its own embedded CLI.
    private func refusedOr(_ message: String) -> CLIError {
        nextID == 2
            ? .message("TaskPaper refused the connection (\(message)). Run the taskpaper inside the TaskPaper app that's running.")
            : .message("Lost the connection to TaskPaper (\(message))")
    }
}
