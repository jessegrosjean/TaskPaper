//
//  AppIntents-Support.swift
//  TaskPaper
//
//  App Intents are a front end to the automation methods, like the CLI and
//  MCP: each intent builds params and calls AutomationHost.
//

import AppIntents
import Foundation

struct TaskPaperIntentError: Error, CustomLocalizedStringResourceConvertible {
    let message: String

    var localizedStringResource: LocalizedStringResource {
        "\(message)"
    }
}

@MainActor
enum IntentBridge {
    static var host: AutomationHost {
        AutomationHost.shared
    }

    static func responseObject(_ result: Any, method: String) throws -> [String: Any] {
        guard let object = result as? [String: Any] else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for \(method)")
        }
        return object
    }

    static func responseItems(_ result: Any, method: String) throws -> [[String: Any]] {
        guard let items = try responseObject(result, method: method)["items"] as? [[String: Any]] else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for \(method)")
        }
        return items
    }

    /// Runs an automation method, turning failures into intent errors.
    static func call(_ method: String, _ params: [String: Any]) async throws -> Any {
        do {
            return try await host.handle(method: method, params: params)
        } catch let failure as AutomationFailure {
            throw TaskPaperIntentError(message: failure.message)
        }
    }

    /// Runs an automation method on a document. A document open without a
    /// window is saved after changes.
    static func call(_ method: String, _ params: [String: Any], in document: OutlineDocument) async throws -> Any {
        var params = params
        params["document"] = host.key(of: document)
        let result = try await call(method, params)
        if document.windowControllers.isEmpty, document.fileURL != nil, document.isDocumentEdited {
            do {
                try await host.save(document)
            } catch let failure as AutomationFailure {
                throw TaskPaperIntentError(message: failure.message)
            }
        }
        return result
    }

    /// The document an intent targets: the given one, or the frontmost. With
    /// display, it has a window; without, a file that isn't open opens without one.
    static func document(_ entity: DocumentEntity?, display: Bool = true) async throws -> OutlineDocument {
        try await document(key: entity?.id, display: display)
    }

    static func document(key: String?, display: Bool = true) async throws -> OutlineDocument {
        do {
            let document = try await host.resolveDocument(key, display: display)
            if display {
                host.showWindowIfHidden(document)
            }
            return document
        } catch let failure as AutomationFailure {
            throw TaskPaperIntentError(message: failure.message)
        }
    }

    /// Runs an item method on a document and returns its items as entities.
    static func items(_ method: String, _ params: [String: Any], in document: OutlineDocument) async throws -> [ItemEntity] {
        let key = host.key(of: document)
        let result = try await call(method, params, in: document)
        let snapshots = try responseItems(result, method: method)
        let ancestors = try await ancestors(of: snapshots, documentKey: key)
        return try snapshots.map { snapshot in
            guard let id = snapshot["id"] as? String else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid item for \(method)")
            }
            let path = ancestors[id] ?? []
            return try ItemEntity(snapshot: snapshot, documentKey: key, documentName: document.displayName ?? "", ancestors: path.map(\.text), project: path.last { $0.type == "project" }?.text)
        }
    }

    /// Each item's ancestors, outermost first, keyed by item id.
    private static func ancestors(of snapshots: [[String: Any]], documentKey: String) async throws -> [String: [(text: String, type: String)]] {
        var refs: [[String: String]] = []
        for snapshot in snapshots {
            guard let id = snapshot["id"] as? String else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid item")
            }
            if snapshot["parent"] != nil {
                refs.append(["id": id])
            }
        }
        if refs.isEmpty {
            return [:]
        }
        let result = try await call("items.get", ["document": documentKey, "items": refs, "relation": "ancestors"])
        let ancestorSnapshots = try responseItems(result, method: "items.get")
        var ancestorsByID: [String: (text: String, type: String, parent: String?)] = [:]
        for each in ancestorSnapshots {
            guard
                let id = each["id"] as? String,
                let text = each["text"] as? String,
                let typeName = each["type"] as? String,
                let type = ItemTypeAppEnum(rawValue: typeName)
            else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid item for items.get")
            }
            let parent: String?
            if let value = each["parent"] {
                guard let parentID = value as? String else {
                    throw TaskPaperIntentError(message: "TaskPaper returned an invalid item for items.get")
                }
                parent = parentID
            } else {
                parent = nil
            }
            ancestorsByID[id] = (text, type.rawValue, parent)
        }
        var paths: [String: [(text: String, type: String)]] = [:]
        for snapshot in snapshots {
            guard let id = snapshot["id"] as? String else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid item")
            }
            var path: [(text: String, type: String)] = []
            let nextParent: String?
            if let value = snapshot["parent"] {
                guard let parentID = value as? String else {
                    throw TaskPaperIntentError(message: "TaskPaper returned an invalid item")
                }
                nextParent = parentID
            } else {
                nextParent = nil
            }
            var next = nextParent
            while let parentID = next {
                guard let ancestor = ancestorsByID[parentID] else {
                    throw TaskPaperIntentError(message: "TaskPaper returned an incomplete ancestor list")
                }
                path.insert((ancestor.text, ancestor.type), at: 0)
                next = ancestor.parent
            }
            paths[id] = path
        }
        return paths
    }

    /// Runs an item method on the given items, or on the target document's
    /// selection when items are omitted.
    static func items(_ method: String, _ params: [String: Any], on items: [ItemEntity]?, defaultDocument: DocumentEntity? = nil) async throws -> [ItemEntity] {
        guard let items else {
            var params = params
            params["items"] = ["@selection"]
            return try await self.items(method, params, in: try await document(defaultDocument, display: false))
        }
        guard !items.isEmpty else {
            return []
        }
        var results: [ItemEntity] = []
        for (key, group) in Dictionary(grouping: items, by: \.documentKey).sorted(by: { $0.key < $1.key }) {
            var params = params
            params["items"] = group.map(\.ref)
            results += try await self.items(method, params, in: try await document(key: key, display: false))
        }
        return results
    }
}

enum ItemTypeAppEnum: String, AppEnum {
    case project
    case task
    case note

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Item Type"
    static let caseDisplayRepresentations: [ItemTypeAppEnum: DisplayRepresentation] = [
        .project: "Project",
        .task: "Task",
        .note: "Note",
    ]
}

enum ItemRelationAppEnum: String, AppEnum {
    case children
    case descendants
    case ancestors
    case parent
    case project

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Relation"
    static let caseDisplayRepresentations: [ItemRelationAppEnum: DisplayRepresentation] = [
        .children: "Children",
        .descendants: "Descendants",
        .ancestors: "Ancestors",
        .parent: "Parent",
        .project: "Containing Project",
    ]
}

enum ItemPositionAppEnum: String, AppEnum {
    case lastChild
    case firstChild
    case before
    case after

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Position"
    static let caseDisplayRepresentations: [ItemPositionAppEnum: DisplayRepresentation] = [
        .lastChild: "At End Of",
        .firstChild: "At Start Of",
        .before: "Before",
        .after: "After",
    ]

    /// Destination params for the automation methods.
    func destination(_ item: ItemEntity?) -> [String: Any] {
        guard let item else {
            return self == .firstChild ? ["position": "first"] : [:]
        }
        switch self {
        case .lastChild: return ["parent": item.ref, "position": "last"]
        case .firstChild: return ["parent": item.ref, "position": "first"]
        case .before: return ["before": item.ref]
        case .after: return ["after": item.ref]
        }
    }
}

enum ItemEditAppEnum: String, AppEnum {
    case setText
    case appendText
    case prependText
    case setLine
    case setType

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Item Edit"
    static let caseDisplayRepresentations: [ItemEditAppEnum: DisplayRepresentation] = [
        .setText: "Set Text",
        .appendText: "Append Text",
        .prependText: "Prepend Text",
        .setLine: "Set Whole Line",
        .setType: "Set Type",
    ]

    /// The items.update key for a text edit.
    var param: String {
        switch self {
        case .setText: "text"
        case .appendText: "appendText"
        case .prependText: "prependText"
        case .setLine: "body"
        case .setType: "type"
        }
    }
}

enum TagEditAppEnum: String, AppEnum {
    case add
    case remove
    case toggle

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Tag Edit"
    static let caseDisplayRepresentations: [TagEditAppEnum: DisplayRepresentation] = [
        .add: "Add",
        .remove: "Remove",
        .toggle: "Toggle",
    ]
}

enum DoneEditAppEnum: String, AppEnum {
    case toggle
    case done
    case notDone

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Done"
    static let caseDisplayRepresentations: [DoneEditAppEnum: DisplayRepresentation] = [
        .toggle: "Toggle Done",
        .done: "Mark Done",
        .notDone: "Mark Not Done",
    ]

    var param: Any {
        switch self {
        case .toggle: "toggle"
        case .done: true
        case .notDone: false
        }
    }
}
