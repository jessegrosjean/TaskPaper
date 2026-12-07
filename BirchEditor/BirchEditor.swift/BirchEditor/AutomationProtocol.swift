//
//  AutomationProtocol.swift
//  BirchEditor
//
//  Shared by TaskPaper's automation server and the `taskpaper` CLI.
//

import Foundation
import JavaScriptCore

/// Newline-delimited JSON-RPC 2.0 over a Unix domain socket. Method names,
/// params and results are defined by the JS automation registry (see
/// `Automation.describe()`), plus the app-level methods in `hostMethods`.
enum AutomationProtocol {
    static let socketName = "cli.sock"

    /// Signing identifier of the embedded CLI, the same in every app variant.
    static let cliIdentifier = "com.hogbaysoftware.TaskPaper3.taskpaper"

    /// The user's real home, also from inside the sandbox.
    static var userHomeDirectory: String {
        if let home = getpwuid(getuid())?.pointee.pw_dir {
            return String(cString: home)
        }
        return NSHomeDirectory()
    }

    /// The App Store build is sandboxed and listens in its container;
    /// Direct and Setapp builds listen in Application Support.
    static func socketPath(bundleIdentifier: String, sandboxed: Bool) -> String {
        let home = userHomeDirectory as NSString
        if sandboxed {
            return home.appendingPathComponent("Library/Containers/\(bundleIdentifier)/Data/\(socketName)")
        } else {
            return home.appendingPathComponent("Library/Application Support/\(bundleIdentifier)/\(socketName)")
        }
    }

    /// Paths a client should try, most specific first.
    static func candidateSocketPaths(bundleIdentifier: String) -> [String] {
        [
            socketPath(bundleIdentifier: bundleIdentifier, sandboxed: true),
            socketPath(bundleIdentifier: bundleIdentifier, sandboxed: false),
        ]
    }

    /// Fills a sockaddr_un, or returns nil when the path is too long.
    static func socketAddress(_ path: String) -> sockaddr_un? {
        var address = sockaddr_un()
        address.sun_family = sa_family_t(AF_UNIX)
        let capacity = MemoryLayout.size(ofValue: address.sun_path)
        let cPath = path.utf8CString
        guard cPath.count <= capacity else {
            return nil
        }
        withUnsafeMutablePointer(to: &address.sun_path) { pointer in
            pointer.withMemoryRebound(to: CChar.self, capacity: capacity) { destination in
                cPath.withUnsafeBufferPointer { source in
                    _ = memcpy(destination, source.baseAddress, source.count)
                }
            }
        }
        return address
    }

    /// Methods the app implements itself. Hosts without the app (the CLI's
    /// file mode) can't run them.
    static var hostMethods: [[String: Any]] {
        [
            [
                "name": "automation.describe",
                "description": "Describe every automation method with its params schema.",
                "scope": "global",
                "mutates": false,
                "params": ["type": "object", "properties": [String: Any](), "additionalProperties": false],
            ],
            [
                "name": "document.list",
                "description": "List open documents, frontmost first.",
                "scope": "global",
                "mutates": false,
                "params": ["type": "object", "properties": [String: Any](), "additionalProperties": false],
            ],
            [
                "name": "document.open",
                "description": "Open a document file in a window.",
                "scope": "global",
                "mutates": false,
                "params": [
                    "type": "object",
                    "properties": ["path": ["type": "string", "description": "Absolute path of the file to open."]],
                    "required": ["path"],
                    "additionalProperties": false,
                ],
            ],
            [
                "name": "document.create",
                "description": "Create an untitled document.",
                "scope": "global",
                "mutates": false,
                "params": [
                    "type": "object",
                    "properties": ["text": ["type": "string", "description": "Initial TaskPaper text."]],
                    "additionalProperties": false,
                ],
            ],
            [
                "name": "document.save",
                "description": "Save a document. Untitled documents can't be saved this way.",
                "scope": "outline",
                "mutates": false,
                "params": [
                    "type": "object",
                    "properties": ["document": documentParam],
                    "additionalProperties": false,
                ],
            ],
            [
                "name": "document.close",
                "description": "Close a document, saving changes first unless discard is true. Untitled documents with changes need discard.",
                "scope": "outline",
                "mutates": false,
                "params": [
                    "type": "object",
                    "properties": [
                        "document": documentParam,
                        "discard": ["type": "boolean", "description": "Close without saving changes."],
                    ],
                    "additionalProperties": false,
                ],
            ],
        ]
    }

    static var documentParam: [String: Any] {
        [
            "type": "string",
            "description": "Document file path or id. Defaults to the frontmost document.",
        ]
    }

    /// The app's preferences that change what methods do, keyed as the JS
    /// registry's AutomationPreferences, from the app's preference keys.
    static let preferenceKeys = [
        "includeDateWhenTaggingDone": "BIncludeDateWhenTaggingDone",
        "removeExtraTagsWhenArchivingDone": "BRemoveExtraTagsWhenArchivingDone",
        "includeProjectWhenArchivingDone": "BIncludeProjectWhenArchivingDone",
    ]

    static func isHostMethod(_ name: String) -> Bool {
        hostMethods.contains { $0["name"] as? String == name }
    }
}

/// JSON-RPC error codes. The -320xx codes match the JS registry's ErrorCode.
enum AutomationErrorCode {
    static let parseError = -32700
    static let invalidRequest = -32600
    static let methodNotFound = -32601
    static let invalidParams = -32602
    static let internalError = -32603
    static let unsupported = -32006
    static let documentNotFound = -32007
}

// `data` holds JSON values, which are never mutated after creation.
struct AutomationFailure: Error, @unchecked Sendable, CustomStringConvertible {
    let code: Int
    let message: String
    var data: Any?

    init(code: Int, message: String, data: Any? = nil) {
        self.code = code
        self.message = message
        self.data = data
    }

    init(json: [String: Any]) {
        code = json["code"] as? Int ?? AutomationErrorCode.internalError
        message = json["message"] as? String ?? "Unknown error"
        data = json["data"]
    }

    var description: String { message }

    var json: [String: Any] {
        var json: [String: Any] = ["code": code, "message": message]
        if let data {
            json["data"] = data
        }
        return json
    }
}

/// The JS automation registry in a JSContext that has loaded a TaskPaper
/// bundle (birchoutline.js or bircheditor.js).
@MainActor
final class AutomationScript {
    let context: JSContext
    let exports: JSValue

    init(context: JSContext, exports: JSValue) {
        self.context = context
        self.exports = exports
    }

    /// Loads a bundle into a new context. JS exceptions are reported by
    /// dispatch(), so the context gets no app exception handler.
    convenience init(bundleURL: URL) throws {
        let source = try String(contentsOf: bundleURL, encoding: .utf8)
        guard let context = JSContext() else {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "Couldn't create a JavaScript context")
        }
        // Calls end before any timer could fire, so timers never run.
        let noop: @convention(block) () -> Int32 = { 0 }
        context.setObject(unsafeBitCast(noop, to: AnyObject.self), forKeyedSubscript: "setTimeout" as NSString)
        context.setObject(unsafeBitCast(noop, to: AnyObject.self), forKeyedSubscript: "clearTimeout" as NSString)
        context.evaluateScript(source, withSourceURL: bundleURL)
        if let exception = context.exception {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "Couldn't load \(bundleURL.lastPathComponent): \(exception)")
        }
        let name = bundleURL.deletingPathExtension().lastPathComponent
        guard let exports = context.objectForKeyedSubscript(name), exports.isObject else {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "\(bundleURL.lastPathComponent) doesn't define \(name)")
        }
        self.init(context: context, exports: exports)
    }

    var automation: JSValue {
        exports.forProperty("Automation")
    }

    /// Registry methods followed by the app's host methods.
    func describe() -> [[String: Any]] {
        let json = context.objectForKeyedSubscript("JSON")!
        let described = automation.invokeMethod("describe", withArguments: [])!
        let string = json.invokeMethod("stringify", withArguments: [described])!.toString()!
        let methods = (try? JSONSerialization.jsonObject(with: Data(string.utf8))) as? [[String: Any]] ?? []
        return methods + AutomationProtocol.hostMethods
    }

    func method(named name: String) -> [String: Any]? {
        describe().first { $0["name"] as? String == name }
    }

    /// Runs a registry method against `outline` (a JS Outline, or nil for
    /// global methods). Returns the result or throws the method's error.
    func dispatch(_ method: String, params: [String: Any], outline: JSValue?, preferences: [String: Bool] = [:]) throws -> Any {
        var callContext: [String: Any] = ["preferences": preferences]
        if let outline {
            callContext["outline"] = outline
        }
        let response = automation.invokeMethod("dispatch", withArguments: [method, try Self.jsonString(params), callContext])!
        return try Self.unwrap(response.toString())
    }

    /// Parses a registry response, `{"result": …}` or `{"error": …}`.
    static func unwrap(_ response: String) throws -> Any {
        guard let json = (try? JSONSerialization.jsonObject(with: Data(response.utf8))) as? [String: Any] else {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "Malformed automation response")
        }
        if let error = json["error"] as? [String: Any] {
            throw AutomationFailure(json: error)
        }
        return json["result"] ?? NSNull()
    }

    static func jsonString(_ object: Any) throws -> String {
        // JSONSerialization raises an Objective-C exception for non-JSON values.
        guard JSONSerialization.isValidJSONObject([object]) else {
            throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "params contain a value that isn't text, a number, a boolean, a list or a record")
        }
        let data = try JSONSerialization.data(withJSONObject: object, options: [.fragmentsAllowed])
        return String(decoding: data, as: UTF8.self)
    }
}
