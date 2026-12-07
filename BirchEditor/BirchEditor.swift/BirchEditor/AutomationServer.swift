//
//  AutomationServer.swift
//  BirchEditor
//

import Darwin
import Foundation
import os.log
import Security

/// Listens on a Unix domain socket for the embedded `taskpaper` CLI and
/// answers its JSON-RPC requests through AutomationHost. Runs on its own
/// queue, which the dispatch sources share.
actor AutomationServer {
    static let shared = AutomationServer()

    private let log = Logger(subsystem: "com.hogbaysoftware.TaskPaper", category: "Automation")
    private let queue = DispatchSerialQueue(label: "com.hogbaysoftware.TaskPaper.automation")
    private var listenSource: DispatchSourceRead?

    nonisolated var unownedExecutor: UnownedSerialExecutor {
        queue.asUnownedSerialExecutor()
    }

    static var socketPath: String {
        let sandboxed = ProcessInfo.processInfo.environment["APP_SANDBOX_CONTAINER_ID"] != nil
        return AutomationProtocol.socketPath(bundleIdentifier: Bundle.main.bundleIdentifier ?? "", sandboxed: sandboxed)
    }

    nonisolated func start() {
        Task { await listen(at: Self.socketPath) }
    }

    /// Synchronous so the socket is gone before the app exits.
    nonisolated func stop() {
        queue.sync {
            assumeIsolated { server in
                server.listenSource?.cancel()
                server.listenSource = nil
            }
        }
    }

    private func listen(at path: String) {
        guard listenSource == nil else {
            return
        }
        guard var address = AutomationProtocol.socketAddress(path) else {
            log.error("Automation socket path is too long: \(path, privacy: .public)")
            return
        }
        try? FileManager.default.createDirectory(atPath: (path as NSString).deletingLastPathComponent, withIntermediateDirectories: true)

        let fd = socket(AF_UNIX, SOCK_STREAM, 0)
        guard fd >= 0 else {
            log.error("socket() failed: \(String(cString: strerror(errno)), privacy: .public)")
            return
        }
        // A stale socket from a crash, or another copy of this app; the newest launch wins.
        unlink(path)
        let bound = withUnsafePointer(to: &address) {
            $0.withMemoryRebound(to: sockaddr.self, capacity: 1) {
                bind(fd, $0, socklen_t(MemoryLayout<sockaddr_un>.size))
            }
        }
        guard bound == 0 else {
            log.error("bind() failed at \(path, privacy: .public): \(String(cString: strerror(errno)), privacy: .public)")
            close(fd)
            return
        }
        chmod(path, S_IRUSR | S_IWUSR)
        guard Darwin.listen(fd, 8) == 0 else {
            log.error("listen() failed: \(String(cString: strerror(errno)), privacy: .public)")
            close(fd)
            unlink(path)
            return
        }

        let source = DispatchSource.makeReadSource(fileDescriptor: fd, queue: queue)
        source.setEventHandler { [log] in
            Self.acceptConnection(on: fd, log: log)
        }
        source.setCancelHandler {
            close(fd)
            unlink(path)
        }
        listenSource = source
        source.resume()
        log.info("Automation listening on \(path, privacy: .public)")
    }

    private static func acceptConnection(on fd: Int32, log: Logger) {
        let connectionFD = accept(fd, nil, nil)
        guard connectionFD >= 0 else {
            return
        }
        var noSigPipe: Int32 = 1
        setsockopt(connectionFD, SOL_SOCKET, SO_NOSIGPIPE, &noSigPipe, socklen_t(MemoryLayout<Int32>.size))
        guard AutomationPeer.isEmbeddedCLI(fd: connectionFD) else {
            log.info("Refused automation connection: peer isn't TaskPaper's embedded CLI")
            close(connectionFD)
            return
        }
        AutomationConnection(fd: connectionFD).start()
    }
}

/// One client connection. Requests are answered in order, one at a time.
private actor AutomationConnection {
    private let fd: Int32
    private let queue: DispatchSerialQueue
    private let lines: AsyncStream<Data>
    private let linesContinuation: AsyncStream<Data>.Continuation
    private var buffer = Data()

    nonisolated var unownedExecutor: UnownedSerialExecutor {
        queue.asUnownedSerialExecutor()
    }

    init(fd: Int32) {
        self.fd = fd
        queue = DispatchSerialQueue(label: "com.hogbaysoftware.TaskPaper.automation.connection.\(fd)")
        (lines, linesContinuation) = AsyncStream.makeStream(of: Data.self)
    }

    nonisolated func start() {
        let source = DispatchSource.makeReadSource(fileDescriptor: fd, queue: queue)
        source.setEventHandler { [self] in
            assumeIsolated { $0.readAvailable() }
        }
        source.setCancelHandler { [fd] in
            close(fd)
        }
        source.resume()

        Task.detached { [self] in
            for await line in lines {
                let response = await AutomationHost.shared.response(for: line)
                write(response)
            }
            source.cancel()
        }
    }

    private func readAvailable() {
        withUnsafeTemporaryAllocation(of: UInt8.self, capacity: 4096) { chunk in
            let count = read(fd, chunk.baseAddress, chunk.count)
            if count > 0 {
                buffer.append(chunk.baseAddress!, count: count)
                while let newline = buffer.firstIndex(of: 0x0A) {
                    let line = Data(buffer[buffer.startIndex ..< newline])
                    buffer.removeSubrange(buffer.startIndex ... newline)
                    if !line.isEmpty {
                        linesContinuation.yield(line)
                    }
                }
            } else if count == 0 || (errno != EAGAIN && errno != EWOULDBLOCK) {
                linesContinuation.finish()
            }
        }
    }

    private nonisolated func write(_ data: Data) {
        data.withUnsafeBytes { raw in
            guard let base = raw.baseAddress else {
                return
            }
            var offset = 0
            while offset < raw.count {
                let written = Darwin.write(fd, base + offset, raw.count - offset)
                if written < 0 {
                    if errno == EINTR {
                        continue
                    }
                    return
                }
                offset += written
            }
        }
    }
}

/// Accepts only TaskPaper's own embedded CLI: the peer process must run
/// `Contents/Helpers/taskpaper` from this app bundle and be signed by this
/// app's team with the CLI's identifier.
enum AutomationPeer {
    static func isEmbeddedCLI(fd: Int32) -> Bool {
        var token = audit_token_t()
        var length = socklen_t(MemoryLayout<audit_token_t>.size)
        guard getsockopt(fd, SOL_LOCAL, LOCAL_PEERTOKEN, &token, &length) == 0 else {
            return false
        }
        let pid = pid_t(token.val.5) // audit_token_to_pid
        let expected = Bundle.main.bundleURL.appendingPathComponent("Contents/Helpers/taskpaper").path
        guard let peerPath = executablePath(pid: pid), canonicalPath(peerPath) == canonicalPath(expected) else {
            return false
        }
        return isSignedLikeThisApp(token: token)
    }

    private static func executablePath(pid: pid_t) -> String? {
        withUnsafeTemporaryAllocation(of: CChar.self, capacity: 4 * Int(MAXPATHLEN)) { buffer in
            guard proc_pidpath(pid, buffer.baseAddress, UInt32(buffer.count)) > 0 else {
                return nil
            }
            return String(cString: buffer.baseAddress!)
        }
    }

    private static func canonicalPath(_ path: String) -> String? {
        withUnsafeTemporaryAllocation(of: CChar.self, capacity: Int(PATH_MAX)) { buffer in
            guard realpath(path, buffer.baseAddress) != nil else {
                return nil
            }
            return String(cString: buffer.baseAddress!)
        }
    }

    private static func isSignedLikeThisApp(token: audit_token_t) -> Bool {
        let team = ownTeamIdentifier()
        guard !team.isEmpty else {
            return false
        }
        let attributes = [kSecGuestAttributeAudit: withUnsafeBytes(of: token) { Data($0) }] as CFDictionary
        var code: SecCode?
        guard SecCodeCopyGuestWithAttributes(nil, attributes, [], &code) == errSecSuccess, let code else {
            return false
        }
        var requirement: SecRequirement?
        let requirementText = "identifier \"\(AutomationProtocol.cliIdentifier)\" and anchor apple generic"
        guard SecRequirementCreateWithString(requirementText as CFString, [], &requirement) == errSecSuccess,
              let requirement,
              SecCodeCheckValidity(code, [], requirement) == errSecSuccess
        else {
            return false
        }
        // Compared here rather than in the requirement: App Store builds carry Apple's leaf certificate.
        var staticCode: SecStaticCode?
        guard SecCodeCopyStaticCode(code, [], &staticCode) == errSecSuccess, let staticCode else {
            return false
        }
        return teamIdentifier(of: staticCode) == team
    }

    private static func ownTeamIdentifier() -> String {
        var code: SecCode?
        var staticCode: SecStaticCode?
        guard SecCodeCopySelf([], &code) == errSecSuccess, let code,
              SecCodeCopyStaticCode(code, [], &staticCode) == errSecSuccess, let staticCode
        else {
            return ""
        }
        return teamIdentifier(of: staticCode)
    }

    private static func teamIdentifier(of staticCode: SecStaticCode) -> String {
        var information: CFDictionary?
        guard SecCodeCopySigningInformation(staticCode, SecCSFlags(rawValue: kSecCSSigningInformation), &information) == errSecSuccess,
              let information = information as? [String: Any]
        else {
            return ""
        }
        return information[kSecCodeInfoTeamIdentifier as String] as? String ?? ""
    }
}
