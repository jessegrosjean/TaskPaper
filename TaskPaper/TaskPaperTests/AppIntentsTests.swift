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
    private var files: [URL] = []

    override func tearDown() async throws {
        for each in documents {
            each.updateChangeCount(.changeCleared)
            each.close()
        }
        documents = []
        for url in files {
            if let document = NSDocumentController.shared.document(for: url) {
                document.updateChangeCount(.changeCleared)
                document.close()
            }
            try? FileManager.default.removeItem(at: url)
        }
        files = []
    }

    private func makeFile(_ text: String) throws -> URL {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("AppIntentsTests-\(UUID().uuidString).taskpaper")
        try text.write(to: url, atomically: true, encoding: .utf8)
        files.append(url)
        return url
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

    func testCreateDocument() async throws {
        let intent = CreateDocumentIntent()
        intent.text = "Inbox:\n\t- new"
        let result = try await intent.perform()
        let entity = try XCTUnwrap(result.value)
        let document = try XCTUnwrap(AutomationHost.shared.documents.first { AutomationHost.shared.key(of: $0) == entity.id })
        documents.append(document)
        let createdText = try await text(of: entity)
        XCTAssertEqual(createdText, "Inbox:\n\t- new")
    }

    func testOpenFile() async throws {
        let url = try makeFile("Inbox:\n\t- opened")
        let intent = OpenFileIntent()
        intent.file = IntentFile(fileURL: url)
        let result = try await intent.perform()
        let entity = try XCTUnwrap(result.value)
        XCTAssertEqual(entity.path, url.path)
        let openedText = try await text(of: entity)
        XCTAssertEqual(openedText, "Inbox:\n\t- opened")
    }

    func testDocumentTransfersAsText() async throws {
        let document = try await makeDocument("Inbox:\n\t- one")
        let text = try await document.text()
        XCTAssertEqual(text, "Inbox:\n\t- one")
    }

    func testDocumentQuery() async throws {
        let document = try await makeDocument("- x")
        let suggested = try await DocumentQuery().suggestedEntities()
        XCTAssertEqual(suggested.first?.id, document.id, "open documents come first, frontmost first")
        let resolved = try await DocumentQuery().entities(for: [document.id, "missing"])
        XCTAssertEqual(resolved.map(\.id), [document.id])
    }

    func testDocumentQueryTypedPaths() async throws {
        let url = try makeFile("- x")
        let matches = try await DocumentQuery().entities(matching: url.path)
        XCTAssertEqual(matches.first?.name, url.lastPathComponent)
        let missing = try await DocumentQuery().entities(matching: url.path + "-missing")
        XCTAssertTrue(missing.isEmpty)
        let resolved = try await DocumentQuery().entities(for: ["/missing.taskpaper", "not a path"])
        XCTAssertEqual(resolved.map(\.id), ["/missing.taskpaper"], "paths resolve, so a missing file fails when the action runs")
    }

    func testBackgroundActionsOpenFilesWithoutAWindowAndSave() async throws {
        let url = try makeFile("Inbox:\n")
        let file = try XCTUnwrap(DocumentQuery.file(url.path))
        let add = AddItemsIntent()
        add.document = file
        add.destination = try await item("/Inbox", in: file)
        add.position = .lastChild
        add.plainType = .task
        add.text = "new"
        _ = try await add.perform()

        let document = try XCTUnwrap(NSDocumentController.shared.document(for: url))
        XCTAssertTrue(document.windowControllers.isEmpty)
        XCTAssertEqual(try String(contentsOf: url, encoding: .utf8), "Inbox:\n\t- new\n")

        let (reopened, _) = try await NSDocumentController.shared.openDocument(withContentsOf: url, display: true)
        XCTAssertTrue(reopened === document)
        XCTAssertFalse(document.windowControllers.isEmpty, "opening the file shows the windowless document")
    }

    func testForegroundActionsShowWindowlessDocuments() async throws {
        let url = try makeFile("Inbox:\n\t- one")
        let file = try XCTUnwrap(DocumentQuery.file(url.path))
        let one = try await item("//one", in: file)
        let document = try XCTUnwrap(NSDocumentController.shared.document(for: url))
        XCTAssertTrue(document.windowControllers.isEmpty)

        let open = OpenItemIntent()
        open.target = one
        _ = try await open.perform()
        XCTAssertFalse(document.windowControllers.isEmpty)
    }

    func testSelectionFallbackDoesNotShowWindowlessDocument() async throws {
        let url = try makeFile("- one")
        let file = try XCTUnwrap(DocumentQuery.file(url.path))
        let selected = GetSelectedItemsIntent()
        selected.document = file

        do {
            _ = try await selected.perform()
            XCTFail("expected an error because a windowless document has no selection")
        } catch let error as TaskPaperIntentError {
            XCTAssertTrue(error.message.contains("@selection"), error.message)
        }

        let document = try XCTUnwrap(NSDocumentController.shared.document(for: url))
        XCTAssertTrue(document.windowControllers.isEmpty)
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
        filtered.query = "//@type = task and not @done"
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
        let staleID = try ItemEntity.encodeID(documentKey: one.documentKey, itemID: "gone", path: one.stablePath)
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

    func testItemsKnowTheirAncestors() async throws {
        let document = try await makeDocument("Home:\n\tErrands:\nWork:\n\tErrands:\n\t\t- call")
        let errands = try await find("//Errands", in: document)
        XCTAssertEqual(errands.map(\.ancestors), [["Home"], ["Work"]])
        let call = try await item("//call", in: document)
        XCTAssertEqual(call.ancestors, ["Work", "Errands"])
    }

    func testItemQueryFindsInTheGivenDocument() async throws {
        let first = try await makeDocument("First:")
        _ = try await makeDocument("Second:")
        let frontmost = try await ItemQuery.find(["type": "project"])
        XCTAssertEqual(frontmost.map(\.text), ["Second"])
        let scoped = try await ItemQuery.find(["type": "project"], in: first)
        XCTAssertEqual(scoped.map(\.text), ["First"])
    }

    // MARK: - Changing

    func testAddItems() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\nWork:")
        let add = AddItemsIntent()
        add.document = document
        add.text = "- top"
        add.position = .lastChild
        add.plainType = .task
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

    func testAddItemsTypesPlainText() async throws {
        let document = try await makeDocument("Inbox:")
        let add = AddItemsIntent()
        add.document = document
        add.destination = try await item("/Inbox", in: document)
        add.position = .lastChild
        add.plainType = .task
        add.text = "buy milk @today\nWork:\n\tplain note"
        let added = try await add.perform().value ?? []
        XCTAssertEqual(added.map(\.type), [.task, .project])
        XCTAssertEqual(added.first?.text, "buy milk")

        add.plainType = .note
        add.text = "kept as note"
        _ = try await add.perform()

        let result = try await text(of: document)
        XCTAssertEqual(result, "Inbox:\n\t- buy milk @today\n\tWork:\n\t\tplain note\n\tkept as note")
    }

    func testEditingDefaultsToTheSelection() async throws {
        let document = try await makeDocument("- one @today")
        try await select("//one", in: document)

        let edit = EditItemsIntent()
        edit.edit = .appendText
        edit.text = "!"
        _ = try await edit.perform()

        let type = EditItemsIntent()
        type.edit = .setType
        type.type = .project
        _ = try await type.perform()

        let result = try await text(of: document)
        XCTAssertEqual(result, "one!: @today")
    }

    func testExplicitlyEmptyItemsDoNotFallBackToSelection() async throws {
        let document = try await makeDocument("- selected")
        try await select("//selected", in: document)

        let edit = EditItemsIntent()
        edit.items = []
        edit.edit = .setText
        edit.text = "changed"
        let edited = try await edit.perform().value ?? []
        XCTAssertTrue(edited.isEmpty)

        let tag = TagItemsIntent()
        tag.items = []
        tag.tag = TagEntity("flag")
        let tagged = try await tag.perform().value ?? []
        XCTAssertTrue(tagged.isEmpty)

        let done = MarkItemsDoneIntent()
        done.items = []
        let marked = try await done.perform().value ?? []
        XCTAssertTrue(marked.isEmpty)

        let related = GetRelatedItemsIntent()
        related.items = []
        let relatives = try await related.perform().value ?? []
        XCTAssertTrue(relatives.isEmpty)

        let unchanged = try await text(of: document)
        XCTAssertEqual(unchanged, "- selected")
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

        let before = try await text(of: document)
        edit.edit = .setText
        edit.text = nil
        do {
            _ = try await edit.perform()
            XCTFail("expected a request for Text")
        } catch {
            let unchanged = try await text(of: document)
            XCTAssertEqual(unchanged, before)
        }
    }

    func testTagItems() async throws {
        let document = try await makeDocument("- one\n- two @flag")
        let tag = TagItemsIntent()
        tag.items = try await find("//*", in: document)
        tag.edit = .add
        tag.tag = TagEntity("@due")
        tag.value = "2026-10-20"
        _ = try await tag.perform()

        tag.edit = .toggle
        tag.tag = TagEntity("flag")
        tag.value = nil
        _ = try await tag.perform()
        let toggledOn = try await text(of: document)
        XCTAssertEqual(toggledOn, "- one @due(2026-10-20) @flag\n- two @flag @due(2026-10-20)")

        tag.edit = .remove
        tag.tag = TagEntity("due")
        tag.items = try await find("//*", in: document)
        let removed = try await tag.perform().value ?? []
        XCTAssertEqual(removed.map(\.tags), [["flag"], ["flag"]])
    }

    func testTagQuery() async throws {
        _ = try await makeDocument("- one @today @due(2026-10-20)\n- two @errand")
        let used = try await TagQuery().suggestedEntities()
        XCTAssertTrue(Set(["today", "due", "errand"]).isSubset(of: used.map(\.id)))
        let matching = try await TagQuery().entities(matching: "@to")
        XCTAssertEqual(matching.first?.id, "to")
        XCTAssertTrue(matching.map(\.id).contains("today"))
        let existing = try await TagQuery().entities(matching: "today")
        XCTAssertEqual(existing.filter { $0.id == "today" }.count, 1)
        let resolved = try await TagQuery().entities(for: ["new"])
        XCTAssertEqual(resolved.map(\.id), ["new"])

    }

    func testItemProperties() async throws {
        let document = try await makeDocument("Home:\n\tErrands:\n\t\t- buy milk @due(2026-10-20) @start(2026-10-18)\n\t- call @done(2026-10-19)")
        let milk = try await item("//buy milk", in: document)
        XCTAssertEqual(milk.project, "Errands")
        let day = { (string: String) in DateComponents(calendar: .current, year: 2026, month: 10, day: Int(string)).date }
        XCTAssertEqual(milk.dueDate, day("20"))
        XCTAssertEqual(milk.startDate, day("18"))
        XCTAssertNil(milk.doneDate)
        let call = try await item("//call", in: document)
        XCTAssertEqual(call.project, "Home")
        XCTAssertEqual(call.doneDate, day("19"))
        let home = try await item("/Home", in: document)
        XCTAssertNil(home.project)
    }

    func testItemPropertyQuery() async throws {
        _ = try await makeDocument("- a @due(2026-10-22)\n- b @due(2026-10-20) @today\n- c @today\nP:\n\t- d @due(2026-10-21)")
        let before = try XCTUnwrap(DateComponents(calendar: .current, year: 2026, month: 10, day: 22).date)
        let isDueBefore: ItemQuery.ComparatorMappingType = { $0.dueDate.map { $0 < before } ?? false }
        let due = try await ItemQuery.filter([isDueBefore], mode: .and, sortedBy: [(\ItemEntity.$dueDate, true)], limit: nil)
        XCTAssertEqual(due.map(\.text), ["b", "d"])
        let latestFirst = try await ItemQuery.filter([], mode: .and, sortedBy: [(\ItemEntity.$dueDate, false)], limit: 3)
        XCTAssertEqual(latestFirst.map(\.text), ["a", "d", "b"])

        let isToday: ItemQuery.ComparatorMappingType = { $0.hasTag("@today") }
        let both = try await ItemQuery.filter([isDueBefore, isToday], mode: .and, sortedBy: [], limit: nil)
        XCTAssertEqual(both.map(\.text), ["b"])
        let either = try await ItemQuery.filter([isDueBefore, isToday], mode: .or, sortedBy: [], limit: 2)
        XCTAssertEqual(either.map(\.text), ["b", "c"])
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

    func testMoveAndDelete() async throws {
        let document = try await makeDocument("Inbox:\n\t- one\nWork:")
        let move = MoveItemsIntent()
        move.items = EntityCollection(entities: [try await item("//one", in: document)])
        move.position = .lastChild
        move.destination = try await item("/Work", in: document)
        _ = try await move.perform()
        let moved = try await text(of: document)
        XCTAssertEqual(moved, "Inbox:\nWork:\n\t- one")

        let delete = DeleteItemsIntent()
        delete.entities = [try await item("/Work", in: document)]
        delete.keepChildren = false
        delete.confirm = false
        let count = try await delete.perform().value
        XCTAssertEqual(count, 2)
        let remaining = try await text(of: document)
        XCTAssertEqual(remaining, "Inbox:")
    }

    func testDeleteConfirmation() async throws {
        let document = try await makeDocument("- one\n- two")
        let items = try await find("//*", in: document)
        XCTAssertEqual(DeleteItemsIntent.confirmation(Array(items.prefix(1)), keepChildren: false), "Delete “one” and its children? You can undo it in TaskPaper.")
        XCTAssertEqual(DeleteItemsIntent.confirmation(items, keepChildren: true), "Delete 2 items? You can undo it in TaskPaper.")
    }

    func testResolveBatchesAndSkipsMissingItems() async throws {
        let document = try await makeDocument("- one\n- two\n- three")
        let items = try await find("//*", in: document)
        let missing = try ItemEntity.encodeID(documentKey: items[0].documentKey, itemID: "missing", path: nil)
        let resolved = await ItemQuery.resolve([items[2].id, missing, items[0].id])
        XCTAssertEqual(resolved.map(\.text), ["three", "one"])
    }

    func testMovesStayInOneDocument() async throws {
        let first = try await makeDocument("- a")
        let second = try await makeDocument("- b")
        let move = MoveItemsIntent()
        move.items = EntityCollection(entities: [try await item("//a", in: first)])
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
        let commands = try await CommandOptionsProvider.commands()
        let hoist = try XCTUnwrap(commands.first { $0.name == "outline-editor:hoist" })
        XCTAssertNotEqual(hoist.title, hoist.name, "the picker shows menu titles")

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
