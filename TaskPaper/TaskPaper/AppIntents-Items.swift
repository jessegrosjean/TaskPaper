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
    static let description = IntentDescription("Finds items with a TaskPaper search (item path). To filter by dates, project or other properties, use Find TaskPaper Items.", categoryName: "Items", resultValueName: "Found Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Search", description: "An item path such as //@today or /Inbox//not @done. Leave empty to search all items.")
    var query: String?

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    @Parameter(title: "Limit", default: 200)
    var limit: Int

    static var parameterSummary: some ParameterSummary {
        Summary("Find items matching \(\.$query) in \(\.$document)") {
            \.$limit
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        var params: [String: Any] = ["limit": max(limit, 0)]
        params["query"] = query.flatMap { $0.isEmpty ? nil : $0 }
        return .result(value: try await IntentBridge.items("items.find", params, in: try await IntentBridge.document(document, display: false)))
    }
}

struct GetSelectedItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Get Selected Items"
    static let description = IntentDescription("Gets the items selected in a document's window.", categoryName: "View", resultValueName: "Selected Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Get selected items in \(\.$document)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        .result(value: try await IntentBridge.items("items.get", ["items": ["@selection"]], in: try await IntentBridge.document(document, display: false)))
    }
}

struct GetRelatedItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Get Related Items"
    static let description = IntentDescription("Gets the children, descendants, ancestors, parent or containing project of items.", categoryName: "Items", resultValueName: "Related Items")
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
    static let description = IntentDescription("Adds items from TaskPaper text: \"- \" starts a task, a trailing \":\" makes a project, @tags are kept, and tabs nest items.", categoryName: "Items", resultValueName: "Added Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Text", inputOptions: String.IntentInputOptions(multiline: true))
    var text: String

    @Parameter(title: "Position", default: .lastChild)
    var position: ItemPositionAppEnum

    @Parameter(title: "Item", description: "Where to add. Defaults to the top level of the document.")
    var destination: ItemEntity?

    @Parameter(title: "Document", description: "Used when no item is given, and lists its projects when you choose an item. Defaults to the frontmost document.")
    var document: DocumentEntity?

    @Parameter(title: "Plain Text As", description: "The type for top-level lines without a \"- \" or \":\" marker.", default: .task)
    var plainType: ItemTypeAppEnum

    static var parameterSummary: some ParameterSummary {
        Summary("Add \(\.$text) \(\.$position) \(\.$destination)") {
            \.$document
            \.$plainType
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        var params = position.destination(destination)
        params["text"] = text
        let target: OutlineDocument
        if let destination {
            target = try await IntentBridge.document(key: destination.documentKey, display: false)
        } else {
            target = try await IntentBridge.document(document, display: false)
        }
        let added = try await IntentBridge.items("items.create", params, in: target)
        let plain = added.filter { $0.type == .note && !$0.body.trimmingCharacters(in: .whitespaces).isEmpty }
        guard plainType != .note, !plain.isEmpty else {
            return .result(value: added)
        }
        let typed = try await IntentBridge.items("items.update", ["type": plainType.rawValue], on: plain)
        let typedByID = Dictionary(typed.map { ($0.itemID, $0) }, uniquingKeysWith: { first, _ in first })
        return .result(value: added.map { typedByID[$0.itemID] ?? $0 })
    }
}

struct EditItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Edit Items"
    static let description = IntentDescription("Sets, appends or prepends item text, or sets item type. Text excludes the \"- \" or \":\" type markers and trailing tags, which are kept; Set Whole Line replaces everything.", categoryName: "Items", resultValueName: "Edited Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Edit", default: .setText)
    var edit: ItemEditAppEnum

    @Parameter(title: "Text")
    var text: String?

    @Parameter(title: "Type", default: .task)
    var type: ItemTypeAppEnum

    @Parameter(title: "Items", description: "Defaults to the selected items.")
    var items: [ItemEntity]?

    static var parameterSummary: some ParameterSummary {
        When(\.$edit, .equalTo, ItemEditAppEnum.setType) {
            Summary("\(\.$edit) of \(\.$items) to \(\.$type)")
        } otherwise: {
            Summary("\(\.$edit) \(\.$text) on \(\.$items)")
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        let params: [String: Any]
        if edit == .setType {
            params = ["type": type.rawValue]
        } else if let text {
            params = [edit.param: text]
        } else {
            throw $text.needsValueError()
        }
        return .result(value: try await IntentBridge.items("items.update", params, on: items))
    }
}

struct TagItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Tag Items"
    static let description = IntentDescription("Adds, removes or toggles a tag. Toggling removes the tag when every item has it.", categoryName: "Tags", resultValueName: "Tagged Items")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Edit", default: .add)
    var edit: TagEditAppEnum

    @Parameter(title: "Tag", description: "Choose a tag used in an open document, or type a new name.")
    var tag: TagEntity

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
        case .add: params = ["setTags": [tag.id: value ?? ""]]
        case .remove: params = ["removeTags": [tag.id]]
        case .toggle: params = ["toggleTags": [tag.id]]
        }
        return .result(value: try await IntentBridge.items("items.update", params, on: items))
    }
}

struct MarkItemsDoneIntent: AppIntent {
    static let title: LocalizedStringResource = "Mark Items Done"
    static let description = IntentDescription("Marks items done or not done, following TaskPaper's setting for adding the date.", categoryName: "Tags", resultValueName: "Marked Items")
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
    static let description = IntentDescription("Moves items, with their children, within a document.", categoryName: "Items", resultValueName: "Moved Items")
    static let supportedModes: IntentModes = .background

    /// Only ids are needed, so Shortcuts skips resolving each item.
    @Parameter(title: "Items")
    var items: EntityCollection<ItemEntity>

    @Parameter(title: "Position", default: .lastChild)
    var position: ItemPositionAppEnum

    @Parameter(title: "Item", description: "Where to move. Defaults to the top level of the document.")
    var destination: ItemEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Move \(\.$items) \(\.$position) \(\.$destination)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<[ItemEntity]> {
        let decoded = items.compactMap(ItemEntity.decodeID)
        guard decoded.count == items.count else {
            throw TaskPaperIntentError(message: "Some items could not be resolved")
        }
        let keys = Set(decoded.map(\.documentKey) + [destination?.documentKey].compactMap { $0 })
        guard keys.count <= 1 else {
            throw TaskPaperIntentError(message: "Items can only be moved within one document")
        }
        guard let key = decoded.first?.documentKey else {
            return .result(value: [])
        }
        var params = position.destination(destination)
        params["items"] = decoded.map(\.ref)
        return .result(value: try await IntentBridge.items("items.move", params, in: try await IntentBridge.document(key: key, display: false)))
    }
}

struct DeleteItemsIntent: DeleteIntent {
    static let title: LocalizedStringResource = "Delete Items"
    static let description = IntentDescription("Deletes items with their children, or only the items when Keep Children is on. You can undo it in TaskPaper.", categoryName: "Items", resultValueName: "Deleted Count")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Items")
    var entities: [ItemEntity]

    @Parameter(title: "Keep Children", default: false)
    var keepChildren: Bool

    @Parameter(title: "Confirm Before Deleting", default: true)
    var confirm: Bool

    static var parameterSummary: some ParameterSummary {
        Summary("Delete \(\.$entities)") {
            \.$keepChildren
            \.$confirm
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<Int> {
        if confirm, !entities.isEmpty {
            try await requestConfirmation(dialog: "\(Self.confirmation(entities, keepChildren: keepChildren))")
        }
        var count = 0
        for (key, group) in Dictionary(grouping: entities, by: \.documentKey) {
            let target = try await IntentBridge.document(key: key, display: false)
            let response = try await IntentBridge.call("items.delete", ["items": group.map(\.ref), "keepChildren": keepChildren], in: target)
            let result = try IntentBridge.responseObject(response, method: "items.delete")
            guard let deleted = result["count"] as? Int, deleted >= 0 else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for items.delete")
            }
            count += deleted
        }
        return .result(value: count)
    }

    static func confirmation(_ items: [ItemEntity], keepChildren: Bool) -> String {
        let one = items.count == 1
        let what = one ? "“\(items[0].text.isEmpty ? items[0].body : items[0].text)”" : String(AttributedString(localized: "^[\(items.count) item](inflect: true)").characters)
        let children = keepChildren ? "" : one ? " and its children" : " and their children"
        return "Delete \(what)\(children)? You can undo it in TaskPaper."
    }
}
