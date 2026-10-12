//
//  OutlineDocumentBundleTests.swift
//  TaskPaperTests
//

@testable import TaskPaper
import XCTest

// OutlineDocumentTests.swift names its test case `OutlineDocument`.
private typealias Document = TaskPaper.OutlineDocument

@MainActor
final class OutlineDocumentBundleTests: XCTestCase {
    private var directory: URL!
    private var documents: [NSDocument] = []

    override func setUp() async throws {
        directory = FileManager.default.temporaryDirectory.appendingPathComponent("OutlineDocumentBundleTests-\(UUID().uuidString)")
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
    }

    override func tearDown() async throws {
        for document in documents {
            document.updateChangeCount(.changeCleared)
            document.close()
        }
        documents = []
        try? FileManager.default.removeItem(at: directory)
    }

    private func makePackage(text: String) throws -> URL {
        let url = directory.appendingPathComponent("doc.taskpaperd")
        try FileManager.default.createDirectory(at: url.appendingPathComponent("assets"), withIntermediateDirectories: true)
        try Data(#"{"version":2,"type":"com.taskpaper.text"}"#.utf8).write(to: url.appendingPathComponent("info.json"))
        try Data(text.utf8).write(to: url.appendingPathComponent("text.taskpaper"))
        try Data("png".utf8).write(to: url.appendingPathComponent("assets/x.png"))
        try Data("css".utf8).write(to: url.appendingPathComponent("style.css"))
        return url
    }

    private func open(_ url: URL) async throws -> Document {
        let document = try await AutomationHost.shared.open(path: url.path)
        documents.append(document)
        return document
    }

    func testOpensAndSavesAPackage() async throws {
        let url = try makePackage(text: "one:\n\t- ./assets/x.png\n")
        let document = try await open(url)
        XCTAssertEqual(document.fileType, TextBundle.typeIdentifier)
        XCTAssertEqual(document.textContents, "one:\n\t- ./assets/x.png\n")
        XCTAssertTrue(document.writableTypes(for: .saveAsOperation).contains(TextBundle.typeIdentifier))

        document.textContents = "two:\n"
        try await document.save(to: url, ofType: TextBundle.typeIdentifier, for: .saveOperation)
        XCTAssertEqual(try String(contentsOf: url.appendingPathComponent("text.taskpaper"), encoding: .utf8), "two:\n")
        XCTAssertEqual(try Data(contentsOf: url.appendingPathComponent("assets/x.png")), Data("png".utf8))
        XCTAssertEqual(try Data(contentsOf: url.appendingPathComponent("style.css")), Data("css".utf8))
    }

    func testAttachingConvertsAnUntitledDocument() async throws {
        let document = try XCTUnwrap(NSDocumentController.shared.makeUntitledDocument(ofType: "com.taskpaper.text") as? Document)
        documents.append(document)
        XCTAssertFalse(document.writableTypes(for: .saveAsOperation).contains(TextBundle.typeIdentifier))

        document.ensureBundleForAttachments(allowsLink: true) { choice in
            XCTAssertEqual(choice, .attach)
        }
        XCTAssertEqual(document.fileType, TextBundle.typeIdentifier)

        let source = directory.appendingPathComponent("My Photo.png")
        try Data("png".utf8).write(to: source)
        XCTAssertEqual(document.addAttachments(fileURLs: [source]), ["./assets/my-photo.png"])
        document.textContents = "./assets/my-photo.png\n"

        let url = directory.appendingPathComponent("new.taskpaperd")
        try await document.save(to: url, ofType: TextBundle.typeIdentifier, for: .saveAsOperation)
        XCTAssertEqual(Set(try FileManager.default.contentsOfDirectory(atPath: url.path)), ["info.json", "text.taskpaper", "assets"])
        XCTAssertEqual(try String(contentsOf: url.appendingPathComponent("text.taskpaper"), encoding: .utf8), "./assets/my-photo.png\n")
        XCTAssertEqual(try Data(contentsOf: url.appendingPathComponent("assets/my-photo.png")), Data("png".utf8))
        XCTAssertEqual(document.existingAttachmentPath(forFileURL: url.appendingPathComponent("assets/my-photo.png")), "./assets/my-photo.png")
    }

    func testRenamingAnAttachmentRewritesLinksAndRenamesTheFile() async throws {
        let url = try makePackage(text: "one:\n\t- see ./assets/x.png\n\t- again ./assets/x.png @today\n\t- not ./assets/x.png.bak\n")
        let document = try await open(url)
        XCTAssertEqual(document.attachmentName(forLinkPath: "./assets/x.png"), "x.png")
        XCTAssertNil(document.attachmentName(forLinkPath: "./assets/missing.png"))
        XCTAssertNil(document.attachmentName(forLinkPath: "./other/x.png"))

        XCTAssertEqual(document.renameAttachment(named: "x.png", to: "Holiday Photo"), "holiday-photo.png")
        XCTAssertEqual(document.textContents, "one:\n\t- see ./assets/holiday-photo.png\n\t- again ./assets/holiday-photo.png @today\n\t- not ./assets/x.png.bak\n")

        try await document.save(to: url, ofType: TextBundle.typeIdentifier, for: .saveOperation)
        XCTAssertEqual(Set(try FileManager.default.contentsOfDirectory(atPath: url.appendingPathComponent("assets").path)), ["holiday-photo.png"])
        XCTAssertEqual(try Data(contentsOf: url.appendingPathComponent("assets/holiday-photo.png")), Data("png".utf8))
    }

    func testListsAttachmentsWithReferencesAndFiltersToThem() async throws {
        let url = try makePackage(text: "one:\n\t- see ./assets/x.png\n\t- again ./assets/x.png @today\n\t- not ./assets/x.png.bak\n")
        let document = try await open(url)
        let infos = document.attachmentInfos()
        XCTAssertEqual(infos.map(\.name), ["x.png"])
        XCTAssertEqual(infos.first?.fileSize, 3)
        XCTAssertEqual(infos.first?.referenceCount, 2)
        XCTAssertEqual(infos.first?.fileURL?.lastPathComponent, "x.png")

        let matches = document.outline.evaluateItemPath(TextBundle.itemPath(matchingLinksTo: "./assets/x.png"))
        XCTAssertEqual(matches.map(\.body), ["see ./assets/x.png", "again ./assets/x.png @today"].map { "- " + $0 })
    }

    func testFindsAttachmentFilesForQuickLook() async throws {
        let url = try makePackage(text: "one:\n\t- see ./assets/x.png\n\t- missing ./assets/gone.png\n\t- again ./assets/x.png\n")
        let document = try await open(url)
        XCTAssertEqual(document.attachmentURL(forLink: "path:./assets/x.png")?.lastPathComponent, "x.png")
        XCTAssertNil(document.attachmentURL(forLink: "path:./assets/gone.png"))
        XCTAssertNil(document.attachmentURL(forLink: "https://example.com/x.png"))

        let view = try XCTUnwrap(document.outlineEditorForSheet?.outlineEditorViewController?.outlineEditorView)
        let textStorage = try XCTUnwrap(view.textStorage)
        XCTAssertEqual(view.attachmentURLs(inItemsOf: NSRange(location: 0, length: textStorage.length)).map(\.lastPathComponent), ["x.png"])
        let missingItem = (textStorage.string as NSString).range(of: "missing")
        XCTAssertEqual(view.attachmentURLs(inItemsOf: NSRange(location: missingItem.location, length: 0)), [])
    }

    func testTrashingAnUnsavedAttachmentRemovesIt() throws {
        let document = try XCTUnwrap(NSDocumentController.shared.makeUntitledDocument(ofType: "com.taskpaper.text") as? Document)
        documents.append(document)
        document.ensureBundleForAttachments(allowsLink: true) { _ in }
        let source = directory.appendingPathComponent("a.txt")
        try Data("a".utf8).write(to: source)
        XCTAssertEqual(document.addAttachments(fileURLs: [source]), ["./assets/a.txt"])

        let infos = document.attachmentInfos()
        XCTAssertEqual(infos.map(\.name), ["a.txt"])
        XCTAssertNil(infos.first?.fileURL)
        XCTAssertEqual(infos.first?.fileSize, 1)

        try document.trashAttachment(named: "a.txt")
        XCTAssertEqual(document.attachmentInfos(), [])
        XCTAssertTrue(FileManager.default.fileExists(atPath: source.path))
    }

    func testSavingAsTaskPaperWritesAPlainFile() async throws {
        let document = try await open(makePackage(text: "one:\n"))
        let url = directory.appendingPathComponent("flat.taskpaper")
        try await document.save(to: url, ofType: "com.taskpaper.text", for: .saveAsOperation)
        XCTAssertEqual(try String(contentsOf: url, encoding: .utf8), "one:\n")
        XCTAssertNil(document.textBundle)
    }

    func testReloadsWhenTheTextFileChangesInPlace() async throws {
        let url = try makePackage(text: "one:\n")
        let document = try await open(url)
        try Data("two:\n".utf8).write(to: url.appendingPathComponent("text.taskpaper"))
        document.presentedSubitemDidChange(at: url.appendingPathComponent("assets/x.png"))
        document.presentedSubitemDidChange(at: url.appendingPathComponent("text.taskpaper"))
        for _ in 0 ..< 50 where document.textContents != "two:\n" {
            try await Task.sleep(for: .milliseconds(100))
        }
        XCTAssertEqual(document.textContents, "two:\n")
    }
}
