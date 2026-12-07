//
//  AppIntents-Items.swift
//  TaskPaper
//
//  Item intents take optional items and default to the frontmost
//  document's selection, so a shortcut doesn't ask for items on every run.
//

import AppIntents

struct FindItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Find Items"
    static let description = IntentDescription("Finds items with a TaskPaper search (item path) and optional filters.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Search", description: "An item path such as //@today or /Inbox//not @done. Leave empty to search all items.")
    var query: String?

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    @Parameter(title: "Type")
    var type: ItemTypeAppEnum?

    @Parameter(title: "Tag", description: "Only items with this tag.")
    var tag: String?

    @Parameter(title: "Text Contains")
    var text: String?

    @Parameter(title: "Done", description: "Only done items (on) or not done items (off).")
    var done: Bool?

    @Parameter(title: "Limit", default: 200)
    var limit: Int

    static var parameterSummary: some ParameterSummary {
        Summary("Find items matching \(\.$query) in \(\.$document)") {
            \.$type
            \.$tag
            \.$text
            \.$done
            \.$limit
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        var params: [String: Any] = ["limit": max(limit, 0)]
        params["query"] = query.flatMap { $0.isEmpty ? nil : $0 }
        params["type"] = type?.rawValue
        params["tag"] = tag.flatMap { $0.isEmpty ? nil : $0 }
        params["text"] = text.flatMap { $0.isEmpty ? nil : $0 }
        params["done"] = done
        return .result(value: try await IntentBridge.items("items.find", params, in: try await IntentBridge.document(document)))
    }
}

struct GetSelectedItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Get Selected Items"
    static let description = IntentDescription("Gets the items selected in a document's window.", categoryName: "View")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Get selected items in \(\.$document)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        .result(value: try await IntentBridge.items("items.get", ["items": ["@selection"]], in: try await IntentBridge.document(document)))
    }
}

struct GetRelatedItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Get Related Items"
    static let description = IntentDescription("Gets the children, descendants, ancestors, parent or containing project of items.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Relation", default: .children)
    var relation: ItemRelationAppEnum

    @Parameter(title: "Items", description: "Defaults to the selected items.")
    var items: [ItemEntity]?

    static var parameterSummary: some ParameterSummary {
        Summary("Get \(\.$relation) of \(\.$items)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        .result(value: try await IntentBridge.items("items.get", ["relation": relation.rawValue], on: items))
    }
}

struct AddItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Add Items"
    static let description = IntentDescription("Adds items from TaskPaper text: \"- \" starts a task, a trailing \":\" makes a project, @tags are kept, and tabs nest items.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Text", inputOptions: String.IntentInputOptions(multiline: true))
    var text: String

    @Parameter(title: "Position", default: .lastChild)
    var position: ItemPositionAppEnum

    @Parameter(title: "Item", description: "Where to add. Defaults to the top level of the document.")
    var destination: ItemEntity?

    @Parameter(title: "Document", description: "Used when no item is given. Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Add \(\.$text) \(\.$position) \(\.$destination)") {
            \.$document
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        var params = position.destination(destination)
        params["text"] = text
        let target: OutlineDocument
        if let destination {
            target = try await IntentBridge.document(DocumentEntity(id: destination.documentKey, name: "", path: nil))
        } else {
            target = try await IntentBridge.document(document)
        }
        return .result(value: try await IntentBridge.items("items.create", params, in: target))
    }
}

struct EditItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Edit Item Text"
    static let description = IntentDescription("Sets, appends or prepends item text. Text excludes the \"- \" or \":\" type markers and trailing tags, which are kept; Set Whole Line replaces everything.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Edit", default: .setText)
    var edit: TextEditAppEnum

    @Parameter(title: "Text")
    var text: String

    @Parameter(title: "Items", description: "Defaults to the selected items.")
    var items: [ItemEntity]?

    static var parameterSummary: some ParameterSummary {
        Summary("\(\.$edit) \(\.$text) on \(\.$items)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        .result(value: try await IntentBridge.items("items.update", [edit.param: text], on: items))
    }
}

struct SetItemTypeIntent: AppIntent {
    static let title: LocalizedStringResource = "Set Item Type"
    static let description = IntentDescription("Makes items projects, tasks or notes.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Type", default: .task)
    var type: ItemTypeAppEnum

    @Parameter(title: "Items", description: "Defaults to the selected items.")
    var items: [ItemEntity]?

    static var parameterSummary: some ParameterSummary {
        Summary("Make \(\.$items) \(\.$type)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        .result(value: try await IntentBridge.items("items.update", ["type": type.rawValue], on: items))
    }
}

struct TagItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Tag Items"
    static let description = IntentDescription("Adds, removes or toggles a tag. Toggling removes the tag when every item has it.", categoryName: "Tags")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Edit", default: .add)
    var edit: TagEditAppEnum

    @Parameter(title: "Tag", description: "A tag name, with or without @.")
    var tag: String

    @Parameter(title: "Value", description: "For Add: the tag's value, such as a date for @due.")
    var value: String?

    @Parameter(title: "Items", description: "Defaults to the selected items.")
    var items: [ItemEntity]?

    static var parameterSummary: some ParameterSummary {
        Summary("\(\.$edit) tag \(\.$tag) on \(\.$items)") {
            \.$value
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        let params: [String: Any]
        switch edit {
        case .add: params = ["setTags": [tag: value ?? ""]]
        case .remove: params = ["removeTags": [tag]]
        case .toggle: params = ["toggleTags": [tag]]
        }
        return .result(value: try await IntentBridge.items("items.update", params, on: items))
    }
}

struct MarkItemsDoneIntent: AppIntent {
    static let title: LocalizedStringResource = "Mark Items Done"
    static let description = IntentDescription("Marks items done or not done, following TaskPaper's setting for adding the date.", categoryName: "Tags")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Done", default: .toggle)
    var done: DoneEditAppEnum

    @Parameter(title: "Items", description: "Defaults to the selected items.")
    var items: [ItemEntity]?

    static var parameterSummary: some ParameterSummary {
        Summary("\(\.$done) on \(\.$items)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        .result(value: try await IntentBridge.items("items.update", ["done": done.param], on: items))
    }
}

struct MoveItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Move Items"
    static let description = IntentDescription("Moves items, with their children, within a document.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Items")
    var items: [ItemEntity]

    @Parameter(title: "Position", default: .lastChild)
    var position: ItemPositionAppEnum

    @Parameter(title: "Item", description: "Where to move. Defaults to the top level of the document.")
    var destination: ItemEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Move \(\.$items) \(\.$position) \(\.$destination)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        try IntentBridge.checkSameDocument(items, destination)
        return .result(value: try await IntentBridge.items("items.move", position.destination(destination), on: items))
    }
}

struct DuplicateItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Duplicate Items"
    static let description = IntentDescription("Copies items with their children. Copies go after the last item unless you choose where.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Items")
    var items: [ItemEntity]

    @Parameter(title: "Position", default: .after)
    var position: ItemPositionAppEnum

    @Parameter(title: "Item", description: "Where to put the copies.")
    var destination: ItemEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Duplicate \(\.$items) \(\.$position) \(\.$destination)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        try IntentBridge.checkSameDocument(items, destination)
        let params = destination == nil ? [:] : position.destination(destination)
        return .result(value: try await IntentBridge.items("items.duplicate", params, on: items))
    }
}

struct DeleteItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Delete Items"
    static let description = IntentDescription("Deletes items with their children, or only the items when Keep Children is on. You can undo it in TaskPaper.", categoryName: "Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Items")
    var items: [ItemEntity]

    @Parameter(title: "Keep Children", default: false)
    var keepChildren: Bool

    static var parameterSummary: some ParameterSummary {
        Summary("Delete \(\.$items)") {
            \.$keepChildren
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<Int> {
        var count = 0
        for (key, group) in Dictionary(grouping: items, by: \.documentKey) {
            let result = try await IntentBridge.call("items.delete", ["document": key, "items": group.map(\.ref), "keepChildren": keepChildren]) as? [String: Any]
            count += result?["count"] as? Int ?? 0
        }
        return .result(value: count)
    }
}

extension IntentBridge {
    /// Moves and copies stay within one document.
    static func checkSameDocument(_ items: [ItemEntity], _ destination: ItemEntity?) throws {
        let keys = Set(items.map(\.documentKey) + [destination?.documentKey].compactMap { $0 })
        if keys.count > 1 {
            throw TaskPaperIntentError(message: "Items can only be moved or copied within one document")
        }
    }
}
