//
//  AppIntents-Documents.swift
//  TaskPaper
//

import AppIntents
import AppKit

struct OpenFileIntent: AppIntent {
    static let title: LocalizedStringResource = "Open File in TaskPaper"
    static let description = IntentDescription("Opens a file in TaskPaper and returns the document.", categoryName: "Documents", resultValueName: "Opened Document")
    static let supportedModes: IntentModes = .foreground

    @Parameter(title: "File")
    var file: IntentFile

    static var parameterSummary: some ParameterSummary {
        Summary("Open \(\.$file) in TaskPaper")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<DocumentEntity> {
        guard let url = file.fileURL else {
            throw TaskPaperIntentError(message: "\(file.filename) isn't a file on disk")
        }
        let accessing = url.startAccessingSecurityScopedResource()
        defer {
            if accessing {
                url.stopAccessingSecurityScopedResource()
            }
        }
        do {
            let (document, _) = try await NSDocumentController.shared.openDocument(withContentsOf: url, display: true)
            guard let outlineDocument = document as? OutlineDocument else {
                throw TaskPaperIntentError(message: "\(url.lastPathComponent) isn't a TaskPaper document")
            }
            return .result(value: DocumentEntity(document: outlineDocument))
        } catch let error as TaskPaperIntentError {
            throw error
        } catch {
            throw TaskPaperIntentError(message: error.localizedDescription)
        }
    }
}

struct CreateDocumentIntent: AppIntent {
    static let title: LocalizedStringResource = "Create Document"
    static let description = IntentDescription("Creates an untitled TaskPaper document, optionally with text.", categoryName: "Documents", resultValueName: "New Document")
    static let supportedModes: IntentModes = .foreground

    @Parameter(title: "Text", inputOptions: String.IntentInputOptions(multiline: true))
    var text: String?

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<DocumentEntity> {
        var params: [String: Any] = [:]
        params["text"] = text
        let response = try await IntentBridge.call("document.create", params)
        let info = try IntentBridge.responseObject(response, method: "document.create")
        guard let id = info["id"] as? String, !id.isEmpty else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for document.create")
        }
        let document = try await IntentBridge.document(DocumentEntity(id: id, name: "", path: nil))
        return .result(value: DocumentEntity(document: document))
    }
}

struct GetDocumentTextIntent: AppIntent {
    static let title: LocalizedStringResource = "Get Document Text"
    static let description = IntentDescription("Gets a document's text in TaskPaper format, including unsaved changes.", categoryName: "Documents", resultValueName: "Document Text")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Get the text of \(\.$document)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<String> {
        let target = try await IntentBridge.document(document, display: false)
        let response = try await IntentBridge.call("outline.getText", [:], in: target)
        let result = try IntentBridge.responseObject(response, method: "outline.getText")
        guard let text = result["text"] as? String else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for outline.getText")
        }
        return .result(value: text)
    }
}

struct SetDocumentTextIntent: AppIntent {
    static let title: LocalizedStringResource = "Set Document Text"
    static let description = IntentDescription("Replaces a document's text. You can undo it in TaskPaper.", categoryName: "Documents")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Text", inputOptions: String.IntentInputOptions(multiline: true))
    var text: String

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Set the text of \(\.$document) to \(\.$text)")
    }

    @MainActor
    func perform() async throws -> some IntentResult {
        let target = try await IntentBridge.document(document, display: false)
        _ = try await IntentBridge.call("outline.setText", ["text": text], in: target)
        return .result()
    }
}

struct ArchiveDoneItemsIntent: AppIntent {
    static let title: LocalizedStringResource = "Archive Done Items"
    static let description = IntentDescription("Moves @done items into the Archive project, following TaskPaper's archive settings.", categoryName: "Items", resultValueName: "Archived Count")
    static let supportedModes: IntentModes = .background

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Archive done items in \(\.$document)")
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<Int> {
        let target = try await IntentBridge.document(document, display: false)
        let response = try await IntentBridge.call("outline.archiveDone", [:], in: target)
        let result = try IntentBridge.responseObject(response, method: "outline.archiveDone")
        guard let count = result["count"] as? Int, count >= 0 else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for outline.archiveDone")
        }
        return .result(value: count)
    }
}
