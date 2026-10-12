//
//  AutomationTests.swift
//  TaskPaperTests
//

@testable import BirchEditorCore
import BirchOutline
@testable import TaskPaper
import XCTest

/// AutomationHost's JSON-RPC handling in the running app, and
/// AutomationScript in a fresh context, as the CLI's file mode uses it.
@MainActor
final class AutomationTests: XCTestCase {
    private var documents: [TaskPaper.OutlineDocument] = []

    override func tearDown() async throws {
        for each in documents {
            each.updateChangeCount(.changeCleared)
            each.close()
        }
        documents = []
    }

    private func request(_ method: String, _ params: [String: Any] = [:], id: Any = 1) async throws -> [String: Any] {
        let data = try JSONSerialization.data(withJSONObject: ["jsonrpc": "2.0", "id": id, "method": method, "params": params])
        let response = await AutomationHost.shared.response(for: data)
        XCTAssertEqual(response.last, 0x0A, "responses end with a newline")
        return try XCTUnwrap(JSONSerialization.jsonObject(with: response) as? [String: Any])
    }

    private func result(_ method: String, _ params: [String: Any] = [:]) async throws -> [String: Any] {
        let response = try await request(method, params)
        XCTAssertNil(response["error"], "\(method): \(String(describing: response["error"]))")
        return try XCTUnwrap(response["result"] as? [String: Any])
    }

    private func errorCode(_ method: String, _ params: [String: Any] = [:]) async throws -> Int? {
        let response = try await request(method, params)
        return (response["error"] as? [String: Any])?["code"] as? Int
    }

    private func createDocument(_ text: String) async throws -> String {
        let info = try await result("document.create", ["text": text])
        let id = try XCTUnwrap(info["id"] as? String)
        documents += AutomationHost.shared.documents.filter { AutomationHost.shared.id(of: $0) == id }
        return id
    }

    // MARK: - Requests

    func testResponseEchoesID() async throws {
        let response = try await request("itemPath.check", ["query": "//@today"], id: "abc")
        XCTAssertEqual(response["id"] as? String, "abc")
        XCTAssertEqual(response["jsonrpc"] as? String, "2.0")
        XCTAssertEqual((response["result"] as? [String: Any])?["valid"] as? Bool, true)
    }

    func testMalformedRequests() async {
        let notJSON = await AutomationHost.shared.response(for: Data("{".utf8))
        let parsed = try? JSONSerialization.jsonObject(with: notJSON) as? [String: Any]
        XCTAssertEqual((parsed?["error"] as? [String: Any])?["code"] as? Int, AutomationErrorCode.parseError)

        let noMethod = await AutomationHost.shared.response(for: Data(#"{"id": 1}"#.utf8))
        let noMethodParsed = try? JSONSerialization.jsonObject(with: noMethod) as? [String: Any]
        XCTAssertEqual((noMethodParsed?["error"] as? [String: Any])?["code"] as? Int, AutomationErrorCode.invalidRequest)
    }

    func testUnknownMethod() async throws {
        let code = try await errorCode("items.frob")
        XCTAssertEqual(code, AutomationErrorCode.methodNotFound)
    }

    func testDescribeIncludesRegistryEditorAndHostMethods() async throws {
        let described = try await result("automation.describe")
        let methods = try XCTUnwrap(described["methods"] as? [[String: Any]])
        let names = Set(methods.compactMap { $0["name"] as? String })
        XCTAssertTrue(names.isSuperset(of: ["items.find", "editor.get", "document.list", "automation.describe"]))
    }

    // MARK: - Documents

    func testUnknownDocument() async throws {
        let byID = try await errorCode("items.find", ["document": "nope"])
        XCTAssertEqual(byID, AutomationErrorCode.documentNotFound)
        let byPath = try await errorCode("items.find", ["document": "/nonexistent/file.taskpaper"])
        XCTAssertEqual(byPath, AutomationErrorCode.documentNotFound)
    }

    func testCreateListAndClose() async throws {
        let id = try await createDocument("Inbox:\n\t- one")
        let listed = try await result("document.list")
        let documents = try XCTUnwrap(listed["documents"] as? [[String: Any]])
        XCTAssertTrue(documents.contains { $0["id"] as? String == id })

        let saveUntitled = try await errorCode("document.save", ["document": id])
        XCTAssertEqual(saveUntitled, AutomationErrorCode.invalidParams)

        _ = try await result("document.close", ["document": id, "discard": true])
        let listedAfter = try await result("document.list")
        let after = try XCTUnwrap(listedAfter["documents"] as? [[String: Any]])
        XCTAssertFalse(after.contains { $0["id"] as? String == id })
    }

    // MARK: - Registry methods through the app

    func testOutlineMethodsUseTheDocument() async throws {
        let id = try await createDocument("Inbox:\n\t- buy milk @today\n\t- call bob")
        let found = try await result("items.find", ["document": id, "query": "//@today"])
        let items = try XCTUnwrap(found["items"] as? [[String: Any]])
        XCTAssertEqual(items.first?["text"] as? String, "buy milk")

        _ = try await result("items.update", ["document": id, "items": ["/Inbox/bob"], "setTags": ["due": "2026-10-20"]])
        let text = try await result("outline.getText", ["document": id])["text"] as? String
        XCTAssertEqual(text, "Inbox:\n\t- buy milk @today\n\t- call bob @due(2026-10-20)")
    }

    func testEditorMethodsUseTheDocumentWindow() async throws {
        let id = try await createDocument("Inbox:\n\t- one\nWork:\n\t- two")
        let state = try await result("editor.update", ["document": id, "focus": "/Work"])
        XCTAssertEqual((state["focused"] as? [String: Any])?["text"] as? String, "Work")

        _ = try await result("editor.update", ["document": id, "select": ["/Inbox/one"]])
        let updated = try await result("items.update", ["document": id, "items": ["@selection"], "setTags": ["flag": ""]])
        XCTAssertEqual((updated["items"] as? [[String: Any]])?.first?["body"] as? String, "- one @flag")
    }

    func testFrontmostDocumentIsTheDefault() async throws {
        let id = try await createDocument("- only")
        let frontmost = AutomationHost.shared.frontmostDocument.map { AutomationHost.shared.id(of: $0) }
        XCTAssertEqual(frontmost, id)
        let found = try await result("items.find", [:])
        XCTAssertEqual(found["total"] as? Int, 1)
    }

    // MARK: - AutomationScript in its own context

    func testScriptInFreshContext() throws {
        let url = try XCTUnwrap(Bundle(for: BirchEditor.self).url(forResource: "bircheditor", withExtension: "js"))
        let script = try AutomationScript(bundleURL: url)
        let outline = script.exports.forProperty("Outline").invokeMethod("createTaskPaperOutline", withArguments: ["- a\n- b @done"])!

        let result = try XCTUnwrap(try script.dispatch("items.find", params: ["done": true], outline: outline) as? [String: Any])
        XCTAssertEqual((result["items"] as? [[String: Any]])?.first?["text"] as? String, "b")

        _ = try script.dispatch("items.update", params: ["items": ["/a"], "done": true], outline: outline, preferences: ["includeDateWhenTaggingDone": false])
        XCTAssertEqual(outline.invokeMethod("serialize", withArguments: []).toString(), "- a @done\n- b @done")

        XCTAssertThrowsError(try script.dispatch("items.find", params: ["query": "//("], outline: outline)) { error in
            XCTAssertEqual((error as? AutomationFailure)?.code, -32003)
        }
        XCTAssertThrowsError(try script.dispatch("editor.get", params: [:], outline: outline)) { error in
            XCTAssertEqual((error as? AutomationFailure)?.code, AutomationErrorCode.unsupported)
        }
    }

    func testDescribeMarksHostMethods() throws {
        let url = try XCTUnwrap(Bundle(for: BirchEditor.self).url(forResource: "bircheditor", withExtension: "js"))
        let methods = try AutomationScript(bundleURL: url).describe()
        XCTAssertTrue(AutomationProtocol.isHostMethod("document.open"))
        XCTAssertFalse(AutomationProtocol.isHostMethod("items.find"))
        XCTAssertEqual(methods.filter { $0["name"] as? String == "document.list" }.count, 1)
    }

    // MARK: - AppleScript

    private func fourCharCode(_ string: String) -> FourCharCode {
        string.utf8.reduce(0) { $0 << 8 | FourCharCode($1) }
    }

    func testAutomateCommandIsInTheScriptingDictionary() throws {
        let command = try XCTUnwrap(NSScriptSuiteRegistry.shared().commandDescription(withAppleEventClass: fourCharCode("BRsu"), andAppleEventCode: fourCharCode("Auto")))
        XCTAssertEqual(command.commandName, "automate")
        let document = try XCTUnwrap(NSScriptClassDescription(for: TaskPaperDocument.self))
        XCTAssertEqual(document.selector(forCommand: command), #selector(TaskPaper.OutlineDocument.handleAutomateCommand(_:)))
    }

    func testAutomateTargetsTheDocument() async throws {
        let id = try await createDocument("Inbox:\n\t- buy milk @today\n\t- call bob")
        let document = try XCTUnwrap(AutomationHost.shared.documents.first { AutomationHost.shared.id(of: $0) == id })
        _ = try await createDocument("- another frontmost document")

        let record = try await AutomationHost.shared.automate(method: "items.find", params: ["query": "//@today"], document: document) as? [String: Any]
        XCTAssertEqual((record?["items"] as? [[String: Any]])?.first?["text"] as? String, "buy milk", "runs on the command's document, not the frontmost")

        let json = try await AutomationHost.shared.automate(method: "items.find", params: #"{"query": "//bob"}"#, document: document) as? [String: Any]
        XCTAssertEqual(json?["total"] as? Int, 1)

        let text = try await AutomationHost.shared.automate(method: "outline.getText", params: nil, document: document) as? [String: Any]
        XCTAssertEqual(text?["text"] as? String, "Inbox:\n\t- buy milk @today\n\t- call bob")

        let check = try await AutomationHost.shared.automate(method: "itemPath.check", params: ["query": "//@today"], document: document) as? [String: Any]
        XCTAssertEqual(check?["valid"] as? Bool, true, "global methods get no document param")
    }

    func testAutomateErrors() async throws {
        let id = try await createDocument("- a")
        let document = try XCTUnwrap(AutomationHost.shared.documents.first { AutomationHost.shared.id(of: $0) == id })
        for (method, params, code) in [
            ("items.frob", nil, AutomationErrorCode.methodNotFound),
            ("items.find", "not json" as Any?, AutomationErrorCode.invalidParams),
            ("items.find", [1, 2] as Any?, AutomationErrorCode.invalidParams),
            ("items.find", ["query": "//("] as Any?, -32003),
        ] as [(String, Any?, Int)] {
            do {
                _ = try await AutomationHost.shared.automate(method: method, params: params, document: document)
                XCTFail("\(method) should fail")
            } catch let failure as AutomationFailure {
                XCTAssertEqual(failure.code, code, failure.message)
            }
        }
    }

    func testAppleScriptParams() async throws {
        let id = try await createDocument("- a @done\n- b")
        let document = try XCTUnwrap(AutomationHost.shared.documents.first { AutomationHost.shared.id(of: $0) == id })
        // A record as AppleScript sends it: user-defined keys and a boolean.
        let params: [String: Any] = ["type": "task", "done": false, "limit": 5]
        let result = try await AutomationHost.shared.automate(method: "items.find", params: params, document: document)
        let items = (result as? [String: Any])?["items"] as? [[String: Any]]
        XCTAssertEqual(items?.map { $0["text"] as? String }, ["b"])
    }

    func testAppleScriptValuePacking() throws {
        XCTAssertEqual(AppleScriptValue.descriptor(true).descriptorType, typeBoolean)
        XCTAssertEqual(AppleScriptValue.descriptor(5).descriptorType, typeSInt32)
        XCTAssertEqual(AppleScriptValue.descriptor(2.5).descriptorType, typeIEEE64BitFloatingPoint)
        XCTAssertEqual(AppleScriptValue.descriptor(NSNull()).typeCodeValue, AppleScriptValue.code("msng"), "null is missing value")
        XCTAssertEqual(AppleScriptValue.value(NSAppleEventDescriptor(boolean: true)) as? Bool, true)

        let result: [String: Any] = ["items": [["text": "b", "tags": [String: Any](), "parent": NSNull(), "depth": 1, "done": false]], "total": 1, "ratio": 0.5]
        let unpacked = try XCTUnwrap(AppleScriptValue.value(AppleScriptValue.descriptor(result)) as? [String: Any])
        XCTAssertEqual(unpacked["total"] as? Int, 1)
        XCTAssertEqual(unpacked["ratio"] as? Double, 0.5)
        let item = try XCTUnwrap((unpacked["items"] as? [[String: Any]])?.first)
        XCTAssertEqual(item["text"] as? String, "b")
        XCTAssertTrue(item["parent"] is NSNull)
        XCTAssertEqual(item["done"] as? Bool, false)
        XCTAssertEqual(item["tags"] as? [String: String], [:], "empty records round trip")
        XCTAssertNoThrow(try JSONSerialization.data(withJSONObject: unpacked))
    }

    func testAppleScriptRecordKeysCompiledToCodes() throws {
        // Inside `tell application "TaskPaper"`, {items:…, name:…, query:…}
        // compiles items and name to codes; query stays a user field.
        let record = NSAppleEventDescriptor.record()
        let list = NSAppleEventDescriptor.list()
        list.insert(NSAppleEventDescriptor(string: "/Inbox"), at: 1)
        record.setDescriptor(list, forKeyword: AppleScriptValue.code("cobj"))
        record.setDescriptor(NSAppleEventDescriptor(string: "x"), forKeyword: AppleScriptValue.code("pnam"))
        let fields = NSAppleEventDescriptor.list()
        fields.insert(NSAppleEventDescriptor(string: "query"), at: 1)
        fields.insert(NSAppleEventDescriptor(string: "//*"), at: 2)
        record.setDescriptor(fields, forKeyword: AppleScriptValue.code("usrf"))

        let value = try XCTUnwrap(AppleScriptValue.value(record) as? [String: Any])
        XCTAssertEqual(value["items"] as? [String], ["/Inbox"])
        XCTAssertEqual(value["name"] as? String, "x")
        XCTAssertEqual(value["query"] as? String, "//*")
    }

    func testAppleScriptParamConversion() async throws {
        let id = try await createDocument("- a")
        let document = try XCTUnwrap(AutomationHost.shared.documents.first { AutomationHost.shared.id(of: $0) == id })
        let date = try XCTUnwrap(Calendar.current.date(from: DateComponents(year: 2026, month: 10, day: 20)))
        let result = try await AutomationHost.shared.automate(method: "items.update", params: ["items": ["/a"], "setTags": ["due": date]], document: document)
        XCTAssertEqual(((result as? [String: Any])?["items"] as? [[String: Any]])?.first?["body"] as? String, "- a @due(2026-10-20)")

        do {
            _ = try await AutomationHost.shared.automate(method: "items.find", params: ["query": NSAppleEventDescriptor.null()], document: document)
            XCTFail("expected an error")
        } catch let failure as AutomationFailure {
            XCTAssertEqual(failure.code, AutomationErrorCode.invalidParams)
        }
    }

    func testInstallCommandLineToolMenuItem() throws {
        let appMenu = try XCTUnwrap(NSApp.mainMenu?.items.first?.submenu)
        let item = try XCTUnwrap(appMenu.items.first { $0.action == #selector(TaskPaperAppDelegate.installCommandLineTool(_:)) })
        XCTAssertEqual(item.title, "Install Command Line Tool…")
        XCTAssertTrue(NSApp.delegate?.responds(to: item.action!) == true)
        XCTAssertTrue(FileManager.default.isExecutableFile(atPath: Bundle.main.bundleURL.appendingPathComponent("Contents/Helpers/taskpaper").path))
    }

    func testSocketPaths() {
        let sandboxed = AutomationProtocol.socketPath(bundleIdentifier: "com.hogbaysoftware.TaskPaper3", sandboxed: true)
        XCTAssertTrue(sandboxed.hasSuffix("Library/Containers/com.hogbaysoftware.TaskPaper3/Data/cli.sock"))
        XCTAssertNotNil(AutomationProtocol.socketAddress(sandboxed), "fits in sockaddr_un")
        let direct = AutomationProtocol.socketPath(bundleIdentifier: "com.hogbaysoftware.TaskPaper3.direct", sandboxed: false)
        XCTAssertTrue(direct.hasSuffix("Library/Application Support/com.hogbaysoftware.TaskPaper3.direct/cli.sock"))
        XCTAssertNotNil(AutomationProtocol.socketAddress(direct), "fits in sockaddr_un")
        XCTAssertNil(AutomationProtocol.socketAddress(String(repeating: "x", count: 200)))
    }
}
