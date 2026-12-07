//
//  MCPServer.swift
//  taskpaper
//
//  `taskpaper mcp`: a Model Context Protocol server on stdin/stdout. Each
//  automation method is a tool, routed like a CLI call.
//

import Foundation

@MainActor
final class MCPServer {
    let environment: Environment
    private var cachedMethods: [[String: Any]]?

    init(environment: Environment) {
        self.environment = environment
    }

    static let supportedProtocolVersions = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"]
    static let toolPrefix = "taskpaper_"

    /// Writable methods that don't change documents, but aren't read-only.
    static let sideEffectMethods: Set = ["editor.update", "command.perform", "document.open", "document.create", "document.save", "document.close"]
    static let destructiveMethods: Set = ["items.delete", "outline.setText", "document.close", "script.evaluate", "editor.evaluateScript"]

    static let instructions = """
    TaskPaper documents are plain-text outlines of projects (lines ending in ":"), tasks (lines starting with "- ") and notes, nested with tabs. Tags look like @today or @due(2026-10-20).

    Target a document with `document`: a file path, a document id from taskpaper_document_list, or nothing for the frontmost document in TaskPaper. A path TaskPaper doesn't have open is read and written directly; everything else goes through the running app.

    Select items with an item path `query` (call taskpaper_itemPath_check with no arguments for the syntax guide) or with `items` refs: item ids from earlier results, item paths starting with "/" that match one item, or "@selection" in the app. Ids stay valid while TaskPaper keeps the document open; for files TaskPaper doesn't have open, ids change on every call, so use paths or queries.

    taskpaper_items_create takes TaskPaper text, so one call can add a project with tasks and tags.
    """

    func run() {
        while let line = readLine(strippingNewline: true) {
            guard !line.trimmingCharacters(in: .whitespaces).isEmpty else {
                continue
            }
            if let response = respond(to: Data(line.utf8)) {
                write(response)
            }
        }
    }

    /// Returns the response message, or nil for notifications.
    func respond(to line: Data) -> [String: Any]? {
        guard let message = (try? JSONSerialization.jsonObject(with: line)) as? [String: Any] else {
            return error(id: NSNull(), code: AutomationErrorCode.parseError, message: "Parse error")
        }
        guard let id = message["id"] else {
            return nil // Notifications, such as notifications/initialized, need no reply.
        }
        guard let method = message["method"] as? String else {
            return error(id: id, code: AutomationErrorCode.invalidRequest, message: "Request has no method")
        }
        let params = message["params"] as? [String: Any] ?? [:]
        switch method {
        case "initialize":
            return result(id: id, initialize(params))
        case "ping":
            return result(id: id, [String: Any]())
        case "tools/list":
            do {
                return result(id: id, ["tools": try tools()])
            } catch {
                return self.error(id: id, code: AutomationErrorCode.internalError, message: "\(error)")
            }
        case "tools/call":
            return result(id: id, callTool(params))
        default:
            return error(id: id, code: AutomationErrorCode.methodNotFound, message: "Method not found: \(method)")
        }
    }

    private func initialize(_ params: [String: Any]) -> [String: Any] {
        let requested = params["protocolVersion"] as? String ?? ""
        let version = Self.supportedProtocolVersions.contains(requested) ? requested : Self.supportedProtocolVersions[0]
        return [
            "protocolVersion": version,
            "capabilities": ["tools": ["listChanged": false]],
            "serverInfo": ["name": "taskpaper", "version": environment.appVersion],
            "instructions": Self.instructions,
        ]
    }

    /// Every method except automation.describe, which tools/list replaces.
    private func methods() throws -> [[String: Any]] {
        if let cachedMethods {
            return cachedMethods
        }
        let methods = try environment.script.describe().filter { $0["name"] as? String != "automation.describe" }
        cachedMethods = methods
        return methods
    }

    static func toolName(_ method: String) -> String {
        toolPrefix + method.replacingOccurrences(of: ".", with: "_")
    }

    private func tools() throws -> [[String: Any]] {
        try methods().map { method in
            let name = method["name"] as? String ?? ""
            let readOnly = method["mutates"] as? Bool != true && !Self.sideEffectMethods.contains(name)
            var schema = method["params"] as? [String: Any] ?? ["type": "object", "properties": [String: Any]()]
            schema["type"] = "object"
            return [
                "name": Self.toolName(name),
                "description": method["description"] as? String ?? "",
                "inputSchema": schema,
                "annotations": [
                    "title": name,
                    "readOnlyHint": readOnly,
                    "destructiveHint": Self.destructiveMethods.contains(name),
                    "idempotentHint": readOnly,
                    "openWorldHint": false,
                ],
            ]
        }
    }

    private func callTool(_ params: [String: Any]) -> [String: Any] {
        let toolName = params["name"] as? String ?? ""
        var arguments = params["arguments"] as? [String: Any] ?? [:]
        do {
            guard let method = try methods().first(where: { Self.toolName($0["name"] as? String ?? "") == toolName }) else {
                return toolError("Unknown tool: \(toolName)")
            }
            if let document = arguments["document"] as? String {
                arguments["document"] = Arguments.normalizeDocument(document)
            }
            let value = try Router(environment: environment).call(method: method, params: arguments)
            var result: [String: Any] = ["content": [["type": "text", "text": try Output.json(value, pretty: false)]]]
            if value is [String: Any] {
                result["structuredContent"] = value
            }
            return result
        } catch let CLIError.failure(failure) {
            return toolError(failure.message, data: failure.data)
        } catch let failure as AutomationFailure {
            return toolError(failure.message, data: failure.data)
        } catch {
            return toolError("\(error)")
        }
    }

    private func toolError(_ message: String, data: Any? = nil) -> [String: Any] {
        var text = message
        if let data, let json = try? Output.json(data, pretty: false) {
            text += " \(json)"
        }
        return ["content": [["type": "text", "text": text]], "isError": true]
    }

    private func result(id: Any, _ result: Any) -> [String: Any] {
        ["jsonrpc": "2.0", "id": id, "result": result]
    }

    private func error(id: Any, code: Int, message: String) -> [String: Any] {
        ["jsonrpc": "2.0", "id": id, "error": ["code": code, "message": message]]
    }

    private func write(_ message: [String: Any]) {
        guard var data = try? JSONSerialization.data(withJSONObject: message, options: [.withoutEscapingSlashes]) else {
            return
        }
        data.append(0x0A)
        FileHandle.standardOutput.write(data)
    }
}
