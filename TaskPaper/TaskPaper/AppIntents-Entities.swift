//
//  AppIntents-Entities.swift
//  TaskPaper
//

import AppIntents
import AppKit
import BirchOutline
import CoreTransferable

// MARK: - Documents

/// An open or recent TaskPaper document. Its id is the file path, or the
/// document's id while it's untitled.
struct DocumentEntity: AppEntity {
    static let typeDisplayRepresentation: TypeDisplayRepresentation = "TaskPaper Document"
    static let defaultQuery = DocumentQuery()

    let id: String

    @Property(title: "Name")
    var name: String

    @Property(title: "Path")
    var path: String?

    var displayRepresentation: DisplayRepresentation {
        DisplayRepresentation(title: "\(name)", subtitle: path.map { "\(($0 as NSString).deletingLastPathComponent)" } ?? "Untitled", image: .init(systemName: "doc.text"))
    }

    init(id: String, name: String, path: String?) {
        self.id = id
        self.name = name
        self.path = path
    }

    @MainActor
    init(document: OutlineDocument) {
        self.init(id: AutomationHost.shared.key(of: document), name: document.displayName ?? "", path: document.fileURL?.path)
    }
}

/// Shares as the document's text, including unsaved changes.
extension DocumentEntity: Transferable {
    static var transferRepresentation: some TransferRepresentation {
        DataRepresentation(exportedContentType: .plainText) { entity in Data(try await entity.text().utf8) }
    }

    @MainActor
    func text() async throws -> String {
        let document = try await IntentBridge.document(self, display: false)
        let response = try await IntentBridge.call("outline.getText", [:], in: document)
        let result = try IntentBridge.responseObject(response, method: "outline.getText")
        guard let text = result["text"] as? String else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for outline.getText")
        }
        return text
    }
}

struct DocumentQuery: EntityStringQuery {
    /// Paths always resolve, so a missing file fails when the action runs
    /// instead of falling back to the frontmost document.
    func entities(for identifiers: [String]) async throws -> [DocumentEntity] {
        let known = await Self.openAndRecent()
        return identifiers.compactMap { id in known.first { $0.id == id } ?? Self.file(id) }
    }

    func suggestedEntities() async throws -> [DocumentEntity] {
        await Self.openAndRecent()
    }

    /// Names of open and recent documents, or a typed path to an existing file.
    func entities(matching string: String) async throws -> [DocumentEntity] {
        let matches = await Self.openAndRecent().filter { $0.name.localizedCaseInsensitiveContains(string) }
        guard let file = Self.file(string), FileManager.default.fileExists(atPath: file.id), !matches.contains(where: { $0.id == file.id }) else {
            return matches
        }
        return [file] + matches
    }

    /// A document named by a path starting with / or ~.
    static func file(_ path: String) -> DocumentEntity? {
        guard path.hasPrefix("/") || path.hasPrefix("~") else {
            return nil
        }
        let url = URL(fileURLWithPath: (path as NSString).expandingTildeInPath).standardizedFileURL
        return DocumentEntity(id: url.path, name: url.lastPathComponent, path: url.path)
    }

    /// Open documents, frontmost first, then recent files. Recent files stay
    /// openable in the sandbox because the document controller keeps access to them.
    @MainActor
    static func openAndRecent() -> [DocumentEntity] {
        let open = AutomationHost.shared.documents.map { DocumentEntity(document: $0) }
        let openPaths = Set(open.compactMap(\.path))
        let recent = NSDocumentController.shared.recentDocumentURLs
            .filter { !openPaths.contains($0.path) }
            .map { DocumentEntity(id: $0.path, name: $0.lastPathComponent, path: $0.path) }
        return open + recent
    }
}

// MARK: - Items

/// An item in a document. Its id combines the document key, the item's id
/// (valid while the document stays open) and, when the item has one, an item
/// path that finds it again after the document reopens.
struct ItemEntity: AppEntity {
    static let typeDisplayRepresentation: TypeDisplayRepresentation = "TaskPaper Item"
    static let defaultQuery = ItemQuery()

    let id: String
    let documentKey: String
    let itemID: String
    let stablePath: String?

    @Property(title: "Text")
    var text: String

    @Property(title: "Line")
    var body: String

    @Property(title: "Type")
    var type: ItemTypeAppEnum

    @Property(title: "Tags")
    var tags: [String]

    @Property(title: "Done")
    var isDone: Bool

    @Property(title: "Document")
    var documentName: String

    @Property(title: "Depth")
    var depth: Int

    /// The containing project's text.
    @Property(title: "Project")
    var project: String?

    /// Dates from the @start, @due and @done tags.
    @Property(title: "Start Date")
    var startDate: Date?

    @Property(title: "Due Date")
    var dueDate: Date?

    @Property(title: "Done Date")
    var doneDate: Date?

    /// Ancestors' text, outermost first.
    let ancestors: [String]

    /// The subtitle tells apart items with the same text, such as two Errands projects.
    var displayRepresentation: DisplayRepresentation {
        DisplayRepresentation(title: "\(text.isEmpty ? body : text)", subtitle: "\(([documentName] + ancestors).joined(separator: " › "))", image: .init(systemName: symbolName))
    }

    var symbolName: String {
        switch type {
        case .project: "folder"
        case .task: isDone ? "checkmark.circle" : "circle"
        case .note: "text.alignleft"
        }
    }

    /// From an automation item snapshot.
    @MainActor
    init(snapshot: [String: Any], documentKey: String, documentName: String, ancestors: [String] = [], project: String? = nil) throws {
        guard
            let itemID = snapshot["id"] as? String, !itemID.isEmpty,
            let text = snapshot["text"] as? String,
            let body = snapshot["body"] as? String,
            let typeName = snapshot["type"] as? String,
            let type = ItemTypeAppEnum(rawValue: typeName),
            let tagValues = snapshot["tags"] as? [String: String],
            let depth = snapshot["depth"] as? Int,
            snapshot["path"] == nil || snapshot["path"] is String,
            snapshot["parent"] == nil || snapshot["parent"] is String
        else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid item")
        }
        self.ancestors = ancestors
        stablePath = snapshot["path"] as? String
        self.documentKey = documentKey
        id = try ItemEntity.encodeID(documentKey: documentKey, itemID: itemID, path: stablePath)
        self.itemID = itemID
        self.text = text
        self.body = body
        self.type = type
        tags = tagValues.keys.sorted().map { name in
            let value = tagValues[name] ?? ""
            return value.isEmpty ? name : "\(name)(\(value))"
        }
        isDone = tagValues["done"] != nil
        self.documentName = documentName
        self.depth = depth
        self.project = project
        let date = { (tag: String) in tagValues[tag].flatMap { $0.isEmpty ? nil : DateTime.parse(dateTime: $0) } }
        startDate = date("start")
        dueDate = date("due")
        doneDate = date("done")
    }

    /// The automation item ref: id first, then the item path.
    var ref: [String: Any] {
        var ref: [String: Any] = ["id": itemID]
        if let stablePath {
            ref["path"] = stablePath
        }
        return ref
    }

    static func encodeID(documentKey: String, itemID: String, path: String?) throws -> String {
        let parts = [documentKey, itemID, path ?? ""]
        let data = try JSONSerialization.data(withJSONObject: parts)
        return String(decoding: data, as: UTF8.self)
    }

    static func decodeID(_ id: String) -> (documentKey: String, ref: [String: Any])? {
        guard let parts = (try? JSONSerialization.jsonObject(with: Data(id.utf8))) as? [String], parts.count == 3 else {
            return nil
        }
        var ref: [String: Any] = ["id": parts[1]]
        if !parts[2].isEmpty {
            ref["path"] = parts[2]
        }
        return (parts[0], ref)
    }
}

extension ItemEntity: Transferable {
    static var transferRepresentation: some TransferRepresentation {
        ProxyRepresentation(exporting: \.body)
    }
}

struct ItemQuery: EntityStringQuery {
    /// Add Items' document, so its Item picker lists that document's items.
    @IntentParameterDependency<AddItemsIntent>(\.$document)
    var addItems

    func entities(for identifiers: [String]) async throws -> [ItemEntity] {
        await Self.resolve(identifiers)
    }

    /// Projects in Add Items' document, else the frontmost document.
    func suggestedEntities() async throws -> [ItemEntity] {
        try await Self.find(["type": "project", "limit": 100], in: addItems?.document)
    }

    func entities(matching string: String) async throws -> [ItemEntity] {
        try await Self.find(["text": string, "limit": 50], in: addItems?.document)
    }

    @MainActor
    static func find(_ params: [String: Any], in document: DocumentEntity? = nil) async throws -> [ItemEntity] {
        if document == nil, AutomationHost.shared.frontmostDocument == nil {
            return []
        }
        return try await IntentBridge.items("items.find", params, in: try await IntentBridge.document(document, display: false))
    }

    /// One items.get per document, in identifier order. Items that no longer
    /// exist are left out.
    @MainActor
    static func resolve(_ identifiers: [String]) async -> [ItemEntity] {
        let decoded = identifiers.compactMap { id in ItemEntity.decodeID(id).map { (id: id, key: $0.documentKey, ref: $0.ref) } }
        var resolved: [String: ItemEntity] = [:]
        for (key, group) in Dictionary(grouping: decoded, by: \.key) {
            guard let document = try? await IntentBridge.document(key: key, display: false) else {
                continue
            }
            // A missing ref fails the whole call, so then resolve one at a time.
            if let items = try? await IntentBridge.items("items.get", ["items": group.map(\.ref)], in: document), items.count == group.count {
                for (each, item) in zip(group, items) {
                    resolved[each.id] = item
                }
                continue
            }
            for each in group {
                if let item = try? await IntentBridge.items("items.get", ["items": [each.ref]], in: document).first {
                    resolved[each.id] = item
                }
            }
        }
        return decoded.compactMap { resolved[$0.id] }
    }
}

/// Gives Shortcuts a Find TaskPaper Items action that filters and sorts by property.
extension ItemQuery: EntityPropertyQuery {
    typealias ComparatorMappingType = (ItemEntity) -> Bool

    // Not Sendable, but only read by AppIntents and immutable.
    nonisolated(unsafe) static let properties = QueryProperties {
        Property(\ItemEntity.$text) {
            ContainsComparator { value in { $0.text.localizedCaseInsensitiveContains(value) } }
            EqualToComparator { value in { $0.text.localizedCaseInsensitiveCompare(value) == .orderedSame } }
            HasPrefixComparator { value in { $0.text.lowercased().hasPrefix(value.lowercased()) } }
        }
        Property(\ItemEntity.$type) {
            EqualToComparator { value in { $0.type == value } }
            NotEqualToComparator { value in { $0.type != value } }
        }
        Property(\ItemEntity.$tags) {
            ContainsComparator { value in { $0.hasTag(value) } }
        }
        Property(\ItemEntity.$isDone) {
            EqualToComparator { value in { $0.isDone == value } }
        }
        Property(\ItemEntity.$project) {
            ContainsComparator { value in { $0.project?.localizedCaseInsensitiveContains(value) ?? false } }
            EqualToComparator { value in { $0.project?.localizedCaseInsensitiveCompare(value ?? "") == .orderedSame } }
        }
        Property(\ItemEntity.$documentName) {
            ContainsComparator { value in { $0.documentName.localizedCaseInsensitiveContains(value) } }
            EqualToComparator { value in { $0.documentName == value } }
        }
        Property(\ItemEntity.$startDate) {
            LessThanComparator { value in { $0.startDate.map { $0 < value } ?? false } }
            GreaterThanComparator { value in { $0.startDate.map { $0 > value } ?? false } }
            IsBetweenComparator { from, to in { $0.startDate.map { (from...to).contains($0) } ?? false } }
        }
        Property(\ItemEntity.$dueDate) {
            LessThanComparator { value in { $0.dueDate.map { $0 < value } ?? false } }
            GreaterThanComparator { value in { $0.dueDate.map { $0 > value } ?? false } }
            IsBetweenComparator { from, to in { $0.dueDate.map { (from...to).contains($0) } ?? false } }
        }
        Property(\ItemEntity.$doneDate) {
            LessThanComparator { value in { $0.doneDate.map { $0 < value } ?? false } }
            GreaterThanComparator { value in { $0.doneDate.map { $0 > value } ?? false } }
            IsBetweenComparator { from, to in { $0.doneDate.map { (from...to).contains($0) } ?? false } }
        }
    }

    nonisolated(unsafe) static let sortingOptions = SortingOptions {
        SortableBy(\ItemEntity.$text)
        SortableBy(\ItemEntity.$startDate)
        SortableBy(\ItemEntity.$dueDate)
        SortableBy(\ItemEntity.$doneDate)
        SortableBy(\ItemEntity.$documentName)
    }

    static var findIntentDescription: IntentDescription? {
        IntentDescription("Finds items in open documents by their properties.", categoryName: "Items", resultValueName: "Found Items")
    }

    func entities(matching comparators: [ComparatorMappingType], mode: ComparatorMode, sortedBy: [EntityQuerySort<ItemEntity>], limit: Int?) async throws -> [ItemEntity] {
        // AppIntents owns the comparators for this call only, so passing them to the main actor is safe.
        nonisolated(unsafe) let comparators = comparators
        nonisolated(unsafe) let sorts = sortedBy.map { (by: $0.by, ascending: $0.order == .ascending) }
        return try await Self.filter(comparators, mode: mode, sortedBy: sorts, limit: limit)
    }

    /// Items of every open document, in document order unless sorted.
    @MainActor
    static func filter(_ comparators: [ComparatorMappingType], mode: ComparatorMode, sortedBy: [(by: PartialKeyPath<ItemEntity>, ascending: Bool)], limit: Int?) async throws -> [ItemEntity] {
        var items: [ItemEntity] = []
        for document in AutomationHost.shared.documents {
            // Filter and sort after fetching, so fetching a capped prefix would miss matches.
            items += try await IntentBridge.items("items.find", ["limit": Int.max], in: document)
        }
        if !comparators.isEmpty {
            items = items.filter { item in
                mode == .and ? comparators.allSatisfy { $0(item) } : comparators.contains { $0(item) }
            }
        }
        if !sortedBy.isEmpty {
            items.sort { a, b in
                for sort in sortedBy {
                    let (aMissing, bMissing) = (isMissing(a, sort.by), isMissing(b, sort.by))
                    if aMissing != bMissing {
                        return bMissing
                    }
                    let order = compare(a, b, by: sort.by)
                    if order != .orderedSame {
                        return sort.ascending ? order == .orderedAscending : order == .orderedDescending
                    }
                }
                return false
            }
        }
        return limit.map { Array(items.prefix($0)) } ?? items
    }

    /// Items without the sorted-by date sort last in either order.
    private static func isMissing(_ item: ItemEntity, _ key: PartialKeyPath<ItemEntity>) -> Bool {
        switch key {
        case \ItemEntity.$startDate: item.startDate == nil
        case \ItemEntity.$dueDate: item.dueDate == nil
        case \ItemEntity.$doneDate: item.doneDate == nil
        default: false
        }
    }

    private static func compare(_ a: ItemEntity, _ b: ItemEntity, by key: PartialKeyPath<ItemEntity>) -> ComparisonResult {
        func dates(_ a: Date?, _ b: Date?) -> ComparisonResult {
            guard let a, let b else {
                return .orderedSame
            }
            return a.compare(b)
        }
        switch key {
        case \ItemEntity.$text: return a.text.localizedStandardCompare(b.text)
        case \ItemEntity.$startDate: return dates(a.startDate, b.startDate)
        case \ItemEntity.$dueDate: return dates(a.dueDate, b.dueDate)
        case \ItemEntity.$doneDate: return dates(a.doneDate, b.doneDate)
        case \ItemEntity.$documentName: return a.documentName.localizedStandardCompare(b.documentName)
        default: return .orderedSame
        }
    }
}

extension ItemEntity {
    /// Matches a tag name, with or without @, or a tag with its value.
    func hasTag(_ tag: String) -> Bool {
        let tag = TagEntity(tag).id.lowercased()
        return tags.contains { each in
            let each = each.lowercased()
            return each == tag || each.hasPrefix(tag + "(")
        }
    }
}

// MARK: - Tags

/// A tag name. Any name is valid, so a shortcut can add a tag that isn't used yet.
struct TagEntity: AppEntity {
    static let typeDisplayRepresentation: TypeDisplayRepresentation = "TaskPaper Tag"
    static let defaultQuery = TagQuery()

    /// The name, without @.
    let id: String

    var displayRepresentation: DisplayRepresentation {
        DisplayRepresentation(title: "@\(id)", image: .init(systemName: "tag"))
    }

    init(_ name: String) {
        let name = name.trimmingCharacters(in: .whitespaces)
        id = name.hasPrefix("@") ? String(name.dropFirst()) : name
    }
}

struct TagQuery: EntityStringQuery {
    func entities(for identifiers: [String]) async throws -> [TagEntity] {
        identifiers.map(TagEntity.init)
    }

    func suggestedEntities() async throws -> [TagEntity] {
        try await Self.used()
    }

    /// Used tags that match, after the typed name when it's new.
    func entities(matching string: String) async throws -> [TagEntity] {
        let typed = TagEntity(string)
        let matches = try await Self.used().filter { typed.id.isEmpty || $0.id.localizedCaseInsensitiveContains(typed.id) }
        if typed.id.isEmpty || matches.contains(where: { $0.id == typed.id }) {
            return matches
        }
        return [typed] + matches
    }

    /// Tags used in open documents.
    @MainActor
    static func used() async throws -> [TagEntity] {
        var names: Set<String> = []
        for document in AutomationHost.shared.documents {
            let response = try await IntentBridge.call("tags.list", [:], in: document)
            let result = try IntentBridge.responseObject(response, method: "tags.list")
            guard let tags = result["tags"] as? [[String: Any]] else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for tags.list")
            }
            for tag in tags {
                guard let name = tag["name"] as? String else {
                    throw TaskPaperIntentError(message: "TaskPaper returned an invalid tag for tags.list")
                }
                names.insert(name)
            }
        }
        return names.sorted { $0.localizedStandardCompare($1) == .orderedAscending }.map(TagEntity.init)
    }
}
