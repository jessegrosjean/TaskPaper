//
//  OutlineDocumentBundleTests.swift
//  TaskPaperTests
//

@testable import BirchEditorCore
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

    private func makePackage(named name: String = "doc", text: String, x: String = "png") throws -> URL {
        let url = directory.appendingPathComponent("\(name).taskpaperd")
        try FileManager.default.createDirectory(at: url.appendingPathComponent("assets"), withIntermediateDirectories: true)
        try Data(#"{"version":2,"type":"com.taskpaper.text"}"#.utf8).write(to: url.appendingPathComponent("info.json"))
        try Data(text.utf8).write(to: url.appendingPathComponent("text.taskpaper"))
        try Data(x.utf8).write(to: url.appendingPathComponent("assets/x.png"))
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

    func testReservesPreviewGapsForLinkedAttachments() async throws {
        userDefaults.set(true, forKey: BShowAttachmentPreviews)
        defer { userDefaults.removeObject(forKey: BShowAttachmentPreviews) }
        let url = try makePackage(text: "one:\n\t- see ./assets/x.png\n\t- none\n\t- missing ./assets/gone.png\n")
        let document = try await open(url)
        let textStorage = try XCTUnwrap(document.outlineEditorForSheet?.textStorage)
        textStorage.clearComputedAttributesInRange(nil)
        let string = textStorage.string as NSString

        let see = string.range(of: "see").location
        XCTAssertEqual((textStorage.attribute(.attachmentPreviewURLs, at: see, effectiveRange: nil) as? [URL])?.map(\.lastPathComponent), ["x.png"])
        XCTAssertEqual(textStorage.attribute(.attachmentPreviewGap, at: see, effectiveRange: nil) as? CGFloat, AttachmentPreview.gapHeight)
        let style = try XCTUnwrap(textStorage.attribute(.paragraphStyle, at: see, effectiveRange: nil) as? NSParagraphStyle)
        XCTAssertGreaterThanOrEqual(style.paragraphSpacing, AttachmentPreview.gapHeight)
        XCTAssertNil(textStorage.attribute(.attachmentPreviewURLs, at: string.range(of: "none").location, effectiveRange: nil))
        XCTAssertNil(textStorage.attribute(.attachmentPreviewURLs, at: string.range(of: "missing").location, effectiveRange: nil))

        userDefaults.set(false, forKey: BShowAttachmentPreviews)
        textStorage.clearComputedAttributesInRange(nil)
        XCTAssertNil(textStorage.attribute(.attachmentPreviewURLs, at: see, effectiveRange: nil))
    }

    func testThumbnailRegeneratesWhenItsFileChanges() async throws {
        let url = directory.appendingPathComponent("image.png")
        try pngData(width: 100, height: 100).write(to: url)
        let square = try await thumbnail(for: url) { _ in true }
        XCTAssertEqual(square.size.width / square.size.height, 1, accuracy: 0.05)

        try pngData(width: 200, height: 100).write(to: url)
        try FileManager.default.setAttributes([.modificationDate: Date().addingTimeInterval(10)], ofItemAtPath: url.path)
        XCTAssertTrue(AttachmentThumbnails.shared.image(for: url) === square, "keeps the old thumbnail while the new one loads")
        let wide = try await thumbnail(for: url) { $0 !== square }
        XCTAssertEqual(wide.size.width / wide.size.height, 2, accuracy: 0.1)
    }

    private func thumbnail(for url: URL, where condition: (NSImage) -> Bool) async throws -> NSImage {
        for _ in 0 ..< 100 {
            if let image = AttachmentThumbnails.shared.image(for: url), condition(image) {
                return image
            }
            try await Task.sleep(for: .milliseconds(50))
        }
        throw CocoaError(.fileReadUnknown)
    }

    private func pngData(width: Int, height: Int) throws -> Data {
        let rep = try XCTUnwrap(NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: width, pixelsHigh: height, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0))
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
        NSColor.systemRed.setFill()
        NSRect(x: 0, y: 0, width: width, height: height).fill()
        NSGraphicsContext.restoreGraphicsState()
        return try XCTUnwrap(rep.representation(using: .png, properties: [:]))
    }

    func testCopiesAttachmentsBetweenDocuments() async throws {
        let source = try await open(makePackage(named: "source", text: "one:\n\t- see ./assets/x.png\n\t- none\n"))
        let target = try await open(makePackage(named: "target", text: "two:\n", x: "other"))

        let data = try XCTUnwrap(source.attachmentPasteboardData(linkedFrom: "- see ./assets/x.png"))
        XCTAssertNil(source.attachmentPasteboardData(linkedFrom: "- none ./assets/x.png.bak"))
        let attachments = try XCTUnwrap(AttachmentPasteboardData(data: data))
        XCTAssertTrue(attachments.isFrom(source))
        XCTAssertFalse(attachments.isFrom(target))
        XCTAssertEqual(attachments.files.keys.sorted(), ["./assets/x.png"])

        // A different x.png is already there, so the copy is renamed.
        let item = target.outline.createItem("- see ./assets/x.png")
        target.importAttachments(attachments.files, into: [item])
        XCTAssertEqual(item.body, "- see ./assets/x-2.png")

        // Importing again reuses the identical copy.
        let again = target.outline.createItem("- again ./assets/x.png")
        target.importAttachments(attachments.files, into: [again])
        XCTAssertEqual(again.body, "- again ./assets/x-2.png")
        XCTAssertEqual(Set(target.attachmentInfos().map(\.name)), ["x.png", "x-2.png"])

        let url = try XCTUnwrap(target.fileURL)
        try await target.save(to: url, ofType: TextBundle.typeIdentifier, for: .saveOperation)
        XCTAssertEqual(try String(contentsOf: url.appendingPathComponent("assets/x-2.png"), encoding: .utf8), "png")
        XCTAssertEqual(try String(contentsOf: url.appendingPathComponent("assets/x.png"), encoding: .utf8), "other")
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
