//
//  AutomationHost.swift
//  BirchEditor
//

import BirchEditorCore
import AppKit
import BirchOutline
import JavaScriptCore

/// Runs automation calls in the app: resolves the `document` param to an
/// open document and its frontmost editor, implements the host methods, and
/// hands everything else to the JS registry.
@MainActor
final class AutomationHost {
    static let shared = AutomationHost()

    var script: AutomationScript {
        AutomationScript(context: BirchOutline.sharedContext.context, exports: BirchOutline.sharedContext.jsBirchExports)
    }

    /// Method scopes by name. The registry doesn't change after launch.
    private lazy var scopes: [String: String] = Dictionary(
        script.describe().compactMap { method in
            (method["name"] as? String).map { ($0, method["scope"] as? String ?? "outline") }
        },
        uniquingKeysWith: { first, _ in first }
    )

    /// Answers one JSON-RPC request line with one response line.
    func response(for request: Data) async -> Data {
        var id: Any = NSNull()
        var response: [String: Any] = ["jsonrpc": "2.0"]
        do {
            guard let json = (try? JSONSerialization.jsonObject(with: request)) as? [String: Any] else {
                throw AutomationFailure(code: AutomationErrorCode.parseError, message: "Request isn't a JSON object")
            }
            id = json["id"] ?? NSNull()
            guard let method = json["method"] as? String else {
                throw AutomationFailure(code: AutomationErrorCode.invalidRequest, message: "Request has no method")
            }
            let params = json["params"] ?? [String: Any]()
            guard let paramsObject = params as? [String: Any] else {
                throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "params must be an object")
            }
            response["result"] = try await handle(method: method, params: paramsObject)
        } catch let failure as AutomationFailure {
            response["error"] = failure.json
        } catch {
            response["error"] = AutomationFailure(code: AutomationErrorCode.internalError, message: error.localizedDescription).json
        }
        response["id"] = id

        var data = (try? JSONSerialization.data(withJSONObject: response, options: [.fragmentsAllowed]))
            ?? Data(#"{"jsonrpc":"2.0","id":null,"error":{"code":-32603,"message":"Couldn't encode the response"}}"#.utf8)
        data.append(0x0A)
        return data
    }

    /// Returns the method's result, or throws AutomationFailure.
    func handle(method: String, params: [String: Any]) async throws -> Any {
        switch method {
        case "automation.describe":
            return ["methods": script.describe()]
        case "document.list":
            let frontmost = frontmostDocument
            return ["documents": documents.map { info($0, frontmost: frontmost) }]
        case "document.open":
            guard let path = params["path"] as? String else {
                throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "params.path is required")
            }
            let document = try await open(path: path)
            showWindowIfHidden(document)
            return info(document, frontmost: frontmostDocument)
        case "document.create":
            return info(try createDocument(text: params["text"] as? String), frontmost: frontmostDocument)
        case "document.save":
            let document = try await resolveDocument(params["document"], display: false)
            try await save(document)
            return info(document, frontmost: frontmostDocument)
        case "document.close":
            let document = try await resolveDocument(params["document"], display: false)
            try await close(document, discard: params["discard"] as? Bool ?? false)
            return [String: Any]()
        default:
            return try await dispatch(method: method, params: params)
        }
    }

    private func dispatch(method: String, params: [String: Any]) async throws -> Any {
        guard let scope = scopes[method] else {
            throw AutomationFailure(code: AutomationErrorCode.methodNotFound, message: "Unknown method: \(method)")
        }
        guard scope != "global" else {
            return try script.dispatch(method, params: params, outline: nil)
        }

        let document = try await resolveDocument(params["document"])
        if let editor = document.outlineEditorForSheet as? OutlineEditor, let jsEditor = editor.jsOutlineEditor {
            let response = script.automation.invokeMethod("dispatchForEditor", withArguments: [jsEditor, method, try AutomationScript.jsonString(params)])!
            return try AutomationScript.unwrap(response.toString())
        }
        let preferences = AutomationProtocol.preferenceKeys.mapValues { UserDefaults.standard.bool(forKey: $0) }
        return try script.dispatch(method, params: params, outline: document.outline.jsOutline, preferences: preferences)
    }

    // MARK: - AppleScript

    /// The AppleScript `automate` command: runs a method on `document`.
    /// Params are an AppleScript record (unpacked to a dictionary) or JSON text.
    func automate(method: String, params: Any?, document: OutlineDocument) async throws -> Any {
        var paramsObject: [String: Any]
        switch params {
        case nil, is NSNull:
            paramsObject = [:]
        case let dictionary as [String: Any]:
            paramsObject = dictionary.mapValues(Self.jsonValue(fromAppleScript:))
        case let json as String:
            guard let object = (try? JSONSerialization.jsonObject(with: Data(json.utf8))) as? [String: Any] else {
                throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "params must be a record or JSON object text")
            }
            paramsObject = object
        default:
            throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "params must be a record or JSON object text")
        }
        // The command's document is the target; global methods take no document.
        if let scope = scopes[method], scope != "global" {
            paramsObject["document"] = key(of: document)
        }
        return try await handle(method: method, params: paramsObject)
    }

    /// AppleScript dates become TaskPaper date text and file URLs become
    /// paths; other values pass through for JSON validation.
    static func jsonValue(fromAppleScript value: Any) -> Any {
        switch value {
        case let date as Date:
            let formatter = DateFormatter()
            formatter.locale = Locale(identifier: "en_US_POSIX")
            formatter.dateFormat = Calendar.current.startOfDay(for: date) == date ? "yyyy-MM-dd" : "yyyy-MM-dd HH:mm"
            return formatter.string(from: date)
        case let url as URL where url.isFileURL:
            return url.path
        case let array as [Any]:
            return array.map(jsonValue(fromAppleScript:))
        case let dictionary as [String: Any]:
            return dictionary.mapValues(jsonValue(fromAppleScript:))
        default:
            return value
        }
    }

    // MARK: - Documents

    var documents: [OutlineDocument] {
        NSApp.orderedDocuments.compactMap { $0 as? OutlineDocument }
    }

    var frontmostDocument: OutlineDocument? {
        documents.first
    }

    func id(of document: OutlineDocument) -> String {
        document.outline.jsOutline.forProperty("id").toString()
    }

    /// How callers name a document in params: its path, or its id while untitled.
    func key(of document: OutlineDocument) -> String {
        document.fileURL?.path ?? id(of: document)
    }

    func info(_ document: OutlineDocument, frontmost: OutlineDocument?) -> [String: Any] {
        [
            "id": id(of: document),
            "name": document.displayName ?? "",
            "path": document.fileURL?.path ?? NSNull(),
            "edited": document.isDocumentEdited,
            "frontmost": document === frontmost,
        ]
    }

    /// A path (starting with / or ~) names a file, opening it if needed, in a
    /// window when display is true; anything else is a document id. Nil
    /// means the frontmost document.
    func resolveDocument(_ param: Any?, display: Bool = true) async throws -> OutlineDocument {
        guard let param = param as? String, !param.isEmpty else {
            guard let document = frontmostDocument else {
                throw AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "No document is open")
            }
            return document
        }
        if param.hasPrefix("/") || param.hasPrefix("~") {
            return try await open(path: param, display: display)
        }
        guard let document = documents.first(where: { id(of: $0) == param }) else {
            throw AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "No open document has id \(param)")
        }
        return document
    }

    private static func canonicalURL(_ url: URL) -> URL {
        url.standardizedFileURL.resolvingSymlinksInPath()
    }

    /// Opens the file, or finds it already open, with or without a window.
    func open(path: String, display: Bool = true) async throws -> OutlineDocument {
        let url = Self.canonicalURL(URL(fileURLWithPath: (path as NSString).expandingTildeInPath))
        // Includes documents open without a window, such as Quick Entry's inbox.
        let open = NSDocumentController.shared.documents.compactMap { $0 as? OutlineDocument }
        if let document = open.first(where: { $0.fileURL.map(Self.canonicalURL) == url }) {
            return document
        }
        guard FileManager.default.fileExists(atPath: url.path) else {
            throw AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "No file at \(url.path)")
        }
        do {
            let (document, _) = try await NSDocumentController.shared.openDocument(withContentsOf: url, display: display)
            guard let outlineDocument = document as? OutlineDocument else {
                throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "\(url.lastPathComponent) isn't a TaskPaper document")
            }
            return outlineDocument
        } catch let failure as AutomationFailure {
            throw failure
        } catch {
            throw AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "Couldn't open \(url.path): \(error.localizedDescription)")
        }
    }

    /// Gives a document that's open without a window one.
    func showWindowIfHidden(_ document: OutlineDocument) {
        if document.windowControllers.isEmpty {
            document.showWindows()
        }
    }

    func createDocument(text: String?) throws -> OutlineDocument {
        let document: NSDocument
        do {
            document = try NSDocumentController.shared.openUntitledDocumentAndDisplay(true)
        } catch {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "Couldn't create a document: \(error.localizedDescription)")
        }
        guard let outlineDocument = document as? OutlineDocument else {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "Couldn't create a TaskPaper document")
        }
        if let text {
            outlineDocument.textContents = text
        }
        return outlineDocument
    }

    func save(_ document: OutlineDocument) async throws {
        guard let url = document.fileURL, let type = document.fileType else {
            throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "\(document.displayName ?? "The document") is untitled; save it in TaskPaper first")
        }
        do {
            try await document.save(to: url, ofType: type, for: .saveOperation)
        } catch {
            throw AutomationFailure(code: AutomationErrorCode.internalError, message: "Couldn't save \(url.path): \(error.localizedDescription)")
        }
    }

    func close(_ document: OutlineDocument, discard: Bool) async throws {
        if document.isDocumentEdited && !discard {
            try await save(document)
        }
        document.close()
    }
}
