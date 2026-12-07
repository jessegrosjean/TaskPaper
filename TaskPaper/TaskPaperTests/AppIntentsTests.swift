//
//  AppIntentsTests.swift
//  TaskPaperTests
//

import AppIntents
@testable import TaskPaper
import XCTest

/// Runs the App Intents' perform() against documents in the test host app.
@MainActor
final class AppIntentsTests: XCTestCase {
    private var documents: [TaskPaper.OutlineDocument] = []

    override func tearDown() async throws {
        for each in documents {
            each.updateChangeCount(.changeCleared)
            each.close()
        }
        documents = []
    }

    private func makeDocument(_ text: String) async throws -> DocumentEntity {
        let created = try await AutomationHost.shared.handle(method: "document.create", params: ["text": text])
        let info = try XCTUnwrap(created as? [String: Any])
        let id = try XCTUnwrap(info["id"] as? String)
        let document = try XCTUnwrap(AutomationHost.shared.documents.first { AutomationHost.shared.id(of: $0) == id })
        documents.append(document)
        return DocumentEntity(document: document)
    }

    private func text(of document: DocumentEntity) async throws -> String {
        let intent = GetDocumentTextIntent()
        intent.document = document
        return try await intent.perform().value ?? ""
    }

    private func find(_ query: String, in document: DocumentEntity) async throws -> [ItemEntity] {
        let intent = FindItemsIntent()
        intent.query = query
        intent.document = document
        intent.limit = 200
        return try await intent.perform().value ?? []
    }

    private func item(_ query: String, in document: DocumentEntity) async throws -> ItemEntity {
        let items = try await find(query, in: document)
        XCTAssertEqual(items.count, 1, query)
        return try XCTUnwrap(items.first)
    }

    private func select(_ query: String, in document: DocumentEntity) async throws {
        _ = try await AutomationHost.shared.handle(method: "editor.update", params: ["document": document.id, "select": [query]])
    }

    // MARK: - Documents

    func testDocumentText() async throws {
        let document = try await makeDocument("Inbox:\n\t- one")
        let initialText = try await text(of: document)
        XCTAssertEqual(initialText, "Inbox:\n\t- one")

        let set = SetDocumentTextIntent()
        set.document = document
        set.text = "Work:\n\t- two"
        _ = try await set.perform()
        let newText = try await text(of: document)
        XCTAssertEqual(newText, "Work:\n\t- two")
    }

    func testFrontmostDocumentIsTheDefault() async throws {
        let document = try await makeDocument("- only")
        let frontmostText = try await GetDocumentTextIntent().perform().value
        let documentText = try await text(of: document)
        XCTAssertEqual(frontmostText, documentText)
    }

    func testArchiveDone() async throws {
        let document = try await makeDocument("- a @done\n- b")
        let intent = ArchiveDoneItemsIntent()
        intent.document = document
        let count = try await intent.perform().value
        XCTAssertEqual(count, 1)
        let archived = try await text(of: document)
        XCTAssertEqual(archived, "- b\nArchive:\n\t- a @done")
    }

    func testDocumentQuery() async throws {
        let document = try await makeDocument("- x")
        let suggested = try await DocumentQuery().suggestedEntities()
        XCTAssertEqual(suggested.first?.id, document.id, "open documents come first, frontmost first")
        let resolved = try await DocumentQuery().entities(for: [document.id, "missing"])
        XCTAssertEqual(resolved.map(\.id), [document.id])
    }

    // MARK: - Finding

    func testFindItems() async throws {
        let document = try await makeDocument("Inbox:\n\t- buy milk @today\n\t- call bob @done\nWork:\n\t- report")
        let today = try await find("//@today", in: document)
        XCTAssertEqual(today.map(\.text), ["buy milk"])
        XCTAssertEqual(today.first?.tags, ["today"])
        XCTAssertEqual(today.first?.type, .task)
        XCTAssertEqual(today.first?.documentName, document.name)

        let filtered = FindItemsIntent()
        filtered.document = document
        filtered.type = .task
        filtered.done = false
        filtered.limit = 200
        let notDone = try await filtered.perform().value ?? []
        XCTAssertEqual(notDone.map(\.text), ["buy milk", "report"])

        filtered.limit = 1
        let limited = try await filtered.perform().value ?? []
        XCTAssertEqual(limited.count, 1)
    }

    func testFindItemsReportsInvalidSearches() async throws {
        let document = try await makeDocument("- a")
        do {
            _ = try await find("//(", in: document)
            XCTFail("expected an error")
        } catch let error as TaskPaperIntentError {
            XCTAssertTrue(error.message.contains("Invalid item path"), error.message)
        }
    }

    func testSelectedAndRelatedItems() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\n\t- two")
        try await select("/Inbox", in: document)
        let selected = GetSelectedItemsIntent()
        selected.document = document
        let selection = try await selected.perform().value ?? []
        XCTAssertEqual(selection.map(\.text), ["Inbox"])

        let related = GetRelatedItemsIntent()
        related.relation = .children
        related.items = selection
        let children = try await related.perform().value ?? []
        XCTAssertEqual(children.map(\.text), ["one", "two"])

        related.relation = .project
        related.items = [children[0]]
        let project = try await related.perform().value ?? []
        XCTAssertEqual(project.map(\.text), ["Inbox"])
    }

    // MARK: - Entities

    func testItemQueryResolvesIDs() async throws {
        let document = try await makeDocument("Inbox:\n\t- one")
        let one = try await item("//one", in: document)
        let resolved = try await ItemQuery().entities(for: [one.id])
        XCTAssertEqual(resolved.map(\.text), ["one"])
    }

    func testItemQueryFallsBackToPath() async throws {
        let document = try await makeDocument("Inbox:\n\t- one")
        let one = try await item("//one", in: document)
        let staleID = ItemEntity.encodeID(documentKey: one.documentKey, itemID: "gone", path: one.stablePath)
        let resolved = try await ItemQuery().entities(for: [staleID, "not json"])
        XCTAssertEqual(resolved.map(\.text), ["one"], "stale item ids resolve by path; bad ids are dropped")
    }

    func testItemQueryStringSearch() async throws {
        _ = try await makeDocument("Inbox:\n\t- buy milk\n\t- call bob")
        let matches = try await ItemQuery().entities(matching: "MILK")
        XCTAssertEqual(matches.map(\.text), ["buy milk"])
        let projects = try await ItemQuery().suggestedEntities()
        XCTAssertEqual(projects.map(\.text), ["Inbox"])
    }

    // MARK: - Changing

    func testAddItems() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\nWork:")
        let add = AddItemsIntent()
        add.document = document
        add.text = "- top"
        add.position = .lastChild
        _ = try await add.perform()

        add.text = "- first\n- second @today"
        add.position = .firstChild
        add.destination = try await item("/Inbox", in: document)
        let added = try await add.perform().value ?? []
        XCTAssertEqual(added.map(\.text), ["first", "second"])

        add.text = "- after one"
        add.position = .after
        add.destination = try await item("//one", in: document)
        _ = try await add.perform()

        let result = try await text(of: document)
        XCTAssertEqual(result, "Inbox:\n\t- first\n\t- second @today\n\t- one\n\t- after one\nWork:\n- top")
    }

    func testEditingDefaultsToTheSelection() async throws {
        let document = try await makeDocument("- one @today")
        try await select("//one", in: document)

        let edit = EditItemsIntent()
        edit.edit = .appendText
        edit.text = "!"
        _ = try await edit.perform()

        let type = SetItemTypeIntent()
        type.type = .project
        _ = try await type.perform()

        let result = try await text(of: document)
        XCTAssertEqual(result, "one!: @today")
    }

    func testEditItemText() async throws {
        let document = try await makeDocument("- one @today")
        let edit = EditItemsIntent()
        edit.items = [try await item("//one", in: document)]
        edit.edit = .setText
        edit.text = "uno"
        let edited = try await edit.perform().value ?? []
        XCTAssertEqual(edited.first?.body, "- uno @today")

        edit.items = edited
        edit.edit = .setLine
        edit.text = "Project:"
        let line = try await edit.perform().value ?? []
        XCTAssertEqual(line.first?.type, .project)
    }

    func testTagItems() async throws {
        let document = try await makeDocument("- one\n- two @flag")
        let tag = TagItemsIntent()
        tag.items = try await find("//*", in: document)
        tag.edit = .add
        tag.tag = "@due"
        tag.value = "2026-10-20"
        _ = try await tag.perform()

        tag.edit = .toggle
        tag.tag = "flag"
        tag.value = nil
        _ = try await tag.perform()
        let toggledOn = try await text(of: document)
        XCTAssertEqual(toggledOn, "- one @due(2026-10-20) @flag\n- two @flag @due(2026-10-20)")

        tag.edit = .remove
        tag.tag = "due"
        tag.items = try await find("//*", in: document)
        let removed = try await tag.perform().value ?? []
        XCTAssertEqual(removed.map(\.tags), [["flag"], ["flag"]])
    }

    func testMarkItemsDone() async throws {
        let document = try await makeDocument("- one\n- two")
        let done = MarkItemsDoneIntent()
        done.items = try await find("//*", in: document)
        done.done = .done
        let marked = try await done.perform().value ?? []
        XCTAssertEqual(marked.map(\.isDone), [true, true])

        done.done = .toggle
        let toggled = try await done.perform().value ?? []
        XCTAssertEqual(toggled.map(\.isDone), [false, false])
    }

    func testMoveDuplicateAndDelete() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\nWork:")
        let move = MoveItemsIntent()
        move.items = [try await item("//one", in: document)]
        move.position = .lastChild
        move.destination = try await item("/Work", in: document)
        _ = try await move.perform()
        let moved = try await text(of: document)
        XCTAssertEqual(moved, "Inbox:\nWork:\n\t- one")

        let duplicate = DuplicateItemsIntent()
        duplicate.items = [try await item("//one", in: document)]
        duplicate.position = .after
        let copies = try await duplicate.perform().value ?? []
        XCTAssertEqual(copies.map(\.text), ["one"])

        let delete = DeleteItemsIntent()
        delete.items = [try await item("/Work", in: document)]
        delete.keepChildren = false
        let count = try await delete.perform().value
        XCTAssertEqual(count, 3)
        let remaining = try await text(of: document)
        XCTAssertEqual(remaining, "Inbox:")
    }

    func testMovesStayInOneDocument() async throws {
        let first = try await makeDocument("- a")
        let second = try await makeDocument("- b")
        let move = MoveItemsIntent()
        move.items = [try await item("//a", in: first)]
        move.position = .after
        move.destination = try await item("//b", in: second)
        do {
            _ = try await move.perform()
            XCTFail("expected an error")
        } catch let error as TaskPaperIntentError {
            XCTAssertTrue(error.message.contains("one document"), error.message)
        }
    }

    // MARK: - Editor

    func testOpenItemSelectsIt() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\n\t- two")
        let open = OpenItemIntent()
        open.target = try await item("//two", in: document)
        _ = try await open.perform()
        let selection = try await GetSelectedItemsIntent().perform().value ?? []
        XCTAssertEqual(selection.map(\.text), ["two"])
    }

    func testShowInDocument() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\nWork:\n\t- two @today")
        let show = ShowInDocumentIntent()
        show.focus = try await item("/Work", in: document)
        show.search = "//@today"
        _ = try await show.perform()
        let editorState = try await AutomationHost.shared.handle(method: "editor.get", params: ["document": document.id])
        let state = try XCTUnwrap(editorState as? [String: Any])
        XCTAssertEqual((state["focused"] as? [String: Any])?["text"] as? String, "Work")
        XCTAssertEqual(state["filter"] as? String, "//@today")
    }

    func testRunCommand() async throws {
        let document = try await makeDocument("Inbox:\n\t- one")
        let names = try await CommandOptionsProvider().results()
        XCTAssertTrue(names.contains("outline-editor:hoist"))

        try await select("/Inbox", in: document)
        let run = RunCommandIntent()
        run.document = document
        run.command = "outline-editor:hoist"
        _ = try await run.perform()
        let editorState = try await AutomationHost.shared.handle(method: "editor.get", params: ["document": document.id])
        let state = try XCTUnwrap(editorState as? [String: Any])
        XCTAssertEqual((state["hoisted"] as? [String: Any])?["text"] as? String, "Inbox")
    }

    func testEvaluateScript() async throws {
        let document = try await makeDocument("Inbox:\n\t- one")
        let evaluate = EvaluateScriptIntent()
        evaluate.document = document
        evaluate.script = "(editor, input) => ({ count: editor.outline.evaluateItemPath(input).length })"
        evaluate.input = "\"//*\""
        let json = try await evaluate.perform().value
        XCTAssertEqual(json, #"{"count":2}"#)

        evaluate.script = "(editor, input) => input + '!'"
        evaluate.input = "hi"
        let string = try await evaluate.perform().value
        XCTAssertEqual(string, "hi!", "non-JSON input is passed as a string; string results come back as is")
    }
}
