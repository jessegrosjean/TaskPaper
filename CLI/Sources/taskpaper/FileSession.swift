//
//  FileSession.swift
//  taskpaper
//

import Foundation

/// Runs a method in-process against a file the app doesn't have open: loads
/// it into the CLI's own JS context and writes it back if the method changed it.
@MainActor
struct FileSession {
    let url: URL
    let script: AutomationScript
    let preferences: [String: Bool]

    func call(method: [String: Any], params: [String: Any]) throws -> Any {
        let name = method["name"] as? String ?? ""
        let url = Self.textFileURL(url.resolvingSymlinksInPath())
        let original: String
        do {
            original = try String(contentsOf: url, encoding: .utf8)
        } catch {
            throw CLIError.failure(AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "Couldn't read \(url.path): \(error.localizedDescription)"))
        }

        let outline = script.exports.forProperty("Outline").invokeMethod("createTaskPaperOutline", withArguments: [original])!
        defer { outline.invokeMethod("destroy", withArguments: []) }
        let result: Any
        do {
            result = try script.dispatch(name, params: params, outline: outline, preferences: preferences)
        } catch let failure as AutomationFailure {
            throw CLIError.failure(failure)
        }

        if method["mutates"] as? Bool == true {
            let text = outline.invokeMethod("serialize", withArguments: []).toString() ?? ""
            if text != original {
                try write(text, to: url)
            }
        }
        return result
    }

    /// A `.taskpaperd` package keeps its text in a `text.*` file at its root.
    private static func textFileURL(_ url: URL) -> URL {
        guard
            (try? url.resourceValues(forKeys: [.isDirectoryKey]))?.isDirectory == true,
            let children = try? FileManager.default.contentsOfDirectory(at: url, includingPropertiesForKeys: nil),
            let textURL = children.first(where: { $0.deletingPathExtension().lastPathComponent.lowercased() == "text" })
        else {
            return url
        }
        return textURL
    }

    /// Replaces the file safely, keeping its permissions and extended
    /// attributes (TaskPaper keeps outline metadata and editor state in them).
    private func write(_ text: String, to url: URL) throws {
        var coordinationError: NSError?
        var writeError: Error?
        NSFileCoordinator(filePresenter: nil).coordinate(writingItemAt: url, options: .forReplacing, error: &coordinationError) { url in
            do {
                let attributes = ExtendedAttributes.read(url)
                let directory = try FileManager.default.url(for: .itemReplacementDirectory, in: .userDomainMask, appropriateFor: url, create: true)
                defer { try? FileManager.default.removeItem(at: directory) }
                let temporary = directory.appendingPathComponent(url.lastPathComponent)
                try Data(text.utf8).write(to: temporary)
                _ = try FileManager.default.replaceItemAt(url, withItemAt: temporary)
                ExtendedAttributes.write(attributes, to: url)
            } catch {
                writeError = error
            }
        }
        if let error = writeError ?? coordinationError {
            throw CLIError.message("Couldn't write \(url.path): \(error.localizedDescription)")
        }
    }
}

enum ExtendedAttributes {
    static func read(_ url: URL) -> [String: Data] {
        url.withUnsafeFileSystemRepresentation { path -> [String: Data] in
            guard let path else {
                return [:]
            }
            let size = listxattr(path, nil, 0, 0)
            guard size > 0 else {
                return [:]
            }
            var names = [CChar](repeating: 0, count: size)
            guard listxattr(path, &names, size, 0) == size else {
                return [:]
            }
            var attributes: [String: Data] = [:]
            for name in names.split(separator: 0).map({ String(decoding: $0.map { UInt8(bitPattern: $0) }, as: UTF8.self) }) {
                let length = getxattr(path, name, nil, 0, 0, 0)
                guard length >= 0 else {
                    continue
                }
                var value = Data(count: length)
                let read = value.withUnsafeMutableBytes { getxattr(path, name, $0.baseAddress, length, 0, 0) }
                if read == length {
                    attributes[name] = value
                }
            }
            return attributes
        }
    }

    static func write(_ attributes: [String: Data], to url: URL) {
        url.withUnsafeFileSystemRepresentation { path in
            guard let path else {
                return
            }
            for (name, value) in attributes {
                _ = value.withUnsafeBytes { setxattr(path, name, $0.baseAddress, value.count, 0, 0) }
            }
        }
    }
}
