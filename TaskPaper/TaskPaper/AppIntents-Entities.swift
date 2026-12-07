//
//  AppIntents-Entities.swift
//  TaskPaper
//

import AppIntents
import AppKit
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
        DisplayRepresentation(title: "\(name)", subtitle: path.map { "\(($0 as NSString).deletingLastPathComponent)" } ?? "Untitled")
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

struct DocumentQuery: EntityStringQuery {
    func entities(for identifiers: [String]) async throws -> [DocumentEntity] {
        let known = await Self.openAndRecent()
        return identifiers.compactMap { id in known.first { $0.id == id } }
    }

    func suggestedEntities() async throws -> [DocumentEntity] {
        await Self.openAndRecent()
    }

    func entities(matching string: String) async throws -> [DocumentEntity] {
        await Self.openAndRecent().filter { $0.name.localizedCaseInsensitiveContains(string) }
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

    var displayRepresentation: DisplayRepresentation {
        DisplayRepresentation(title: "\(text.isEmpty ? body : text)", subtitle: "\(documentName)")
    }

    /// From an automation item snapshot.
    init(snapshot: [String: Any], documentKey: String, documentName: String) {
        itemID = snapshot["id"] as? String ?? ""
        stablePath = snapshot["path"] as? String
        self.documentKey = documentKey
        id = ItemEntity.encodeID(documentKey: documentKey, itemID: itemID, path: stablePath)
        text = snapshot["text"] as? String ?? ""
        body = snapshot["body"] as? String ?? ""
        type = ItemTypeAppEnum(rawValue: snapshot["type"] as? String ?? "") ?? .note
        let tagValues = snapshot["tags"] as? [String: String] ?? [:]
        tags = tagValues.keys.sorted().map { name in
            let value = tagValues[name] ?? ""
            return value.isEmpty ? name : "\(name)(\(value))"
        }
        isDone = tagValues["done"] != nil
        self.documentName = documentName
        depth = snapshot["depth"] as? Int ?? 0
    }

    /// The automation item ref: id first, then the item path.
    var ref: [String: Any] {
        var ref: [String: Any] = ["id": itemID]
        if let stablePath {
            ref["path"] = stablePath
        }
        return ref
    }

    static func encodeID(documentKey: String, itemID: String, path: String?) -> String {
        let parts = [documentKey, itemID, path ?? ""]
        let data = (try? JSONSerialization.data(withJSONObject: parts)) ?? Data()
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
    func entities(for identifiers: [String]) async throws -> [ItemEntity] {
        await Self.resolve(identifiers)
    }

    /// The frontmost document's projects.
    func suggestedEntities() async throws -> [ItemEntity] {
        try await Self.find(["type": "project", "limit": 100])
    }

    func entities(matching string: String) async throws -> [ItemEntity] {
        try await Self.find(["text": string, "limit": 50])
    }

    @MainActor
    static func find(_ params: [String: Any]) async throws -> [ItemEntity] {
        guard AutomationHost.shared.frontmostDocument != nil else {
            return []
        }
        return try await IntentBridge.items("items.find", params, in: try await IntentBridge.document(nil))
    }

    /// Items that no longer exist are left out.
    @MainActor
    static func resolve(_ identifiers: [String]) async -> [ItemEntity] {
        var results: [ItemEntity] = []
        for identifier in identifiers {
            guard let (documentKey, ref) = ItemEntity.decodeID(identifier),
                  let document = try? await AutomationHost.shared.resolveDocument(documentKey),
                  let items = try? await IntentBridge.items("items.get", ["items": [ref]], in: document)
            else {
                continue
            }
            results += items
        }
        return results
    }
}
