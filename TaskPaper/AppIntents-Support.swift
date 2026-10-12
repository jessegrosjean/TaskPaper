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

    /// Runs an automation method, turning failures into intent errors.
    static func call(_ method: String, _ params: [String: Any]) async throws -> Any {
        do {
            return try await host.handle(method: method, params: params)
        } catch let failure as AutomationFailure {
            throw TaskPaperIntentError(message: failure.message)
        }
    }

    /// The document an intent targets: the given one, or the frontmost.
    static func document(_ entity: DocumentEntity?) async throws -> OutlineDocument {
        do {
            return try await host.resolveDocument(entity?.id)
        } catch let failure as AutomationFailure {
            throw TaskPaperIntentError(message: failure.message)
        }
    }

    /// Runs an item method on a document and returns its items as entities.
    static func items(_ method: String, _ params: [String: Any], in document: OutlineDocument) async throws -> [ItemEntity] {
        var params = params
        let key = host.key(of: document)
        params["document"] = key
        let result = try await call(method, params)
        let snapshots = (result as? [String: Any])?["items"] as? [[String: Any]] ?? []
        return snapshots.map { ItemEntity(snapshot: $0, documentKey: key, documentName: document.displayName ?? "") }
    }

    /// Runs an item method on the given items, once per document, or on the
    /// target document's selection when there are none.
    static func items(_ method: String, _ params: [String: Any], on items: [ItemEntity]?, defaultDocument: DocumentEntity? = nil) async throws -> [ItemEntity] {
        guard let items, !items.isEmpty else {
            var params = params
            params["items"] = ["@selection"]
            return try await self.items(method, params, in: try await document(defaultDocument))
        }
        var results: [ItemEntity] = []
        for (key, group) in Dictionary(grouping: items, by: \.documentKey).sorted(by: { $0.key < $1.key }) {
            var params = params
            params["items"] = group.map(\.ref)
            results += try await self.items(method, params, in: try await host.resolveDocument(key))
        }
        return results
    }
}

extension AutomationHost {
    /// How intents name a document: its path, or its id while untitled.
    func key(of document: OutlineDocument) -> String {
        document.fileURL?.path ?? id(of: document)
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

enum TextEditAppEnum: String, AppEnum {
    case setText
    case appendText
    case prependText
    case setLine

    static let typeDisplayRepresentation: TypeDisplayRepresentation = "Text Edit"
    static let caseDisplayRepresentations: [TextEditAppEnum: DisplayRepresentation] = [
        .setText: "Set Text",
        .appendText: "Append Text",
        .prependText: "Prepend Text",
        .setLine: "Set Whole Line",
    ]

    var param: String {
        switch self {
        case .setText: "text"
        case .appendText: "appendText"
        case .prependText: "prependText"
        case .setLine: "body"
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
