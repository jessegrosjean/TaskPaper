//
//  TextBundleTests.swift
//  TaskPaperTests
//

@testable import TaskPaper
import XCTest

final class TextBundleTests: XCTestCase {
    private func file(_ string: String) -> FileWrapper {
        FileWrapper(regularFileWithContents: Data(string.utf8))
    }

    private func package(_ children: [String: FileWrapper]) -> FileWrapper {
        FileWrapper(directoryWithFileWrappers: children)
    }

    func testReadAndRewrite() throws {
        let assets = package(["a.png": file("png")])
        let bundle = try TextBundle(fileWrapper: package([
            "info.json": file(#"{"version":2,"type":"com.taskpaper.text","other":"kept"}"#),
            "text.taskpaper": file("one:\n"),
            "assets": assets,
            "style.css": file("css"),
        ]))
        XCTAssertEqual(bundle.textData, Data("one:\n".utf8))

        let children = try XCTUnwrap(bundle.fileWrapper(replacingTextData: Data("two:\n".utf8), creatorIdentifier: "test").fileWrappers)
        XCTAssertEqual(Set(children.keys), ["info.json", "text.taskpaper", "assets", "style.css"])
        XCTAssertTrue(children["assets"] === assets)
        XCTAssertEqual(children["text.taskpaper"]?.regularFileContents, Data("two:\n".utf8))

        let info = try XCTUnwrap(JSONSerialization.jsonObject(with: XCTUnwrap(children["info.json"]?.regularFileContents)) as? [String: Any])
        XCTAssertEqual(info["other"] as? String, "kept")
        XCTAssertEqual(info["creatorIdentifier"] as? String, "test")
        XCTAssertEqual(info["type"] as? String, "com.taskpaper.text")
        XCTAssertEqual(info["version"] as? Int, 2)
    }

    func testTextFileIsFoundInAnyCaseAndRenamedOnWrite() throws {
        let bundle = try TextBundle(fileWrapper: package(["TEXT.txt": file("x")]))
        XCTAssertEqual(bundle.textData, Data("x".utf8))
        let children = try XCTUnwrap(bundle.fileWrapper(replacingTextData: Data(), creatorIdentifier: "test").fileWrappers)
        XCTAssertEqual(Set(children.keys), ["info.json", "text.taskpaper"])
    }

    func testMissingTextFileThrows() {
        XCTAssertThrowsError(try TextBundle(fileWrapper: package(["info.json": file("{}")])))
        XCTAssertThrowsError(try TextBundle(fileWrapper: file("flat")))
    }

    func testFreshBundleHasNoAssets() throws {
        let children = try XCTUnwrap(TextBundle().fileWrapper(replacingTextData: Data(), creatorIdentifier: "test").fileWrappers)
        XCTAssertEqual(Set(children.keys), ["info.json", "text.taskpaper"])
    }

    func testAddAssetSanitizesAndUniques() {
        var bundle = TextBundle()
        XCTAssertEqual(bundle.addAsset(preferredName: "My Photo.PNG", fileWrapper: file("1")), "assets/my-photo.png")
        XCTAssertEqual(bundle.addAsset(preferredName: "my photo.png", fileWrapper: file("2")), "assets/my-photo-2.png")
        XCTAssertEqual(bundle.addAsset(preferredName: "a/b:c%d#e?f.txt", fileWrapper: file("3")), "assets/a-b-c-d-e-f.txt")
        XCTAssertEqual(bundle.addAsset(preferredName: ".hidden", fileWrapper: file("4")), "assets/asset.hidden")
        XCTAssertTrue(bundle.containsAsset(named: "my-photo-2.png"))
    }

    func testAddAssetKeepsExistingWrappers() throws {
        let existing = file("old")
        var bundle = try TextBundle(fileWrapper: package([
            "text.taskpaper": file(""),
            "assets": package(["old.png": existing]),
        ]))
        let assets = bundle.assetsWrapper
        _ = bundle.addAsset(preferredName: "new.png", fileWrapper: file("new"))
        XCTAssertTrue(bundle.assetsWrapper === assets)
        XCTAssertTrue(bundle.assetsWrapper?.fileWrappers?["old.png"] === existing)
    }

    func testAddedAssetWithAClashingNameKeepsItsContentsOnDisk() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("TextBundleTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let url = directory.appendingPathComponent("doc.taskpaperd")
        try FileManager.default.createDirectory(at: url.appendingPathComponent("assets"), withIntermediateDirectories: true)
        try Data("".utf8).write(to: url.appendingPathComponent("text.taskpaper"))
        try Data("other".utf8).write(to: url.appendingPathComponent("assets/x.png"))
        let source = directory.appendingPathComponent("x.png")
        try Data("png".utf8).write(to: source)

        var bundle = try TextBundle(fileWrapper: FileWrapper(url: url))
        XCTAssertEqual(bundle.addAsset(preferredName: "x.png", fileWrapper: try FileWrapper(url: source, options: .immediate)), "assets/x-2.png")
        let destination = directory.appendingPathComponent("saved.taskpaperd")
        try bundle.fileWrapper(replacingTextData: Data(), creatorIdentifier: "test").write(to: destination, options: [], originalContentsURL: url)

        XCTAssertEqual(try String(contentsOf: destination.appendingPathComponent("assets/x.png"), encoding: .utf8), "other")
        XCTAssertEqual(try String(contentsOf: destination.appendingPathComponent("assets/x-2.png"), encoding: .utf8), "png")
    }

    func testRenameAssetKeepsExtensionAndUniques() throws {
        let photo = file("photo")
        var bundle = try TextBundle(fileWrapper: package([
            "text.taskpaper": file(""),
            "assets": package(["photo.png": photo, "taken.png": file("taken")]),
        ]))
        XCTAssertEqual(bundle.renameAsset(named: "photo.png", preferredName: "My Pic"), "my-pic.png")
        XCTAssertTrue(bundle.assetsWrapper?.fileWrappers?["my-pic.png"] === photo)
        XCTAssertFalse(bundle.containsAsset(named: "photo.png"))
        XCTAssertEqual(bundle.renameAsset(named: "my-pic.png", preferredName: "Taken.png"), "taken-2.png")
        XCTAssertEqual(bundle.renameAsset(named: "taken-2.png", preferredName: "taken-2"), "taken-2.png")
        XCTAssertNil(bundle.renameAsset(named: "missing.png", preferredName: "x"))

        XCTAssertTrue(bundle.removeAsset(named: "taken-2.png"))
        XCTAssertFalse(bundle.removeAsset(named: "taken-2.png"))
        XCTAssertEqual(bundle.assetsWrapper?.fileWrappers?.keys.sorted(), ["taken.png"])
    }

    func testReplacingLinksAppliesRenamesAllAtOnce() {
        XCTAssertEqual(
            TextBundle.replacingLinks(in: "./assets/a.png ./assets/a-2.png", renames: ["./assets/a.png": "./assets/a-2.png", "./assets/a-2.png": "./assets/a-3.png"]),
            "./assets/a-2.png ./assets/a-3.png"
        )
    }

    func testItemPathMatchingLinksEscapesRegexAndQuotes() {
        XCTAssertEqual(TextBundle.itemPath(matchingLinksTo: "./assets/a.png"), #"@text matches "(^|\\s)\\.\\/assets\\/a\\.png(\\s|$)""#)
        XCTAssertEqual(TextBundle.itemPath(matchingLinksTo: #"./assets/my\ "q".png"#), #"@text matches "(^|\\s)\\.\\/assets\\/my\\\\ \"q\"\\.png(\\s|$)""#)
    }

    func testReplacingLinksMatchesWholeLinksOnly() {
        let text = "./assets/a.png and ./assets/a.png.bak, x./assets/a.png ./assets/a.png\\ b ./assets/a.png"
        XCTAssertEqual(
            TextBundle.replacingLinks(in: text, renames: ["./assets/a.png": "./assets/b.png"]),
            "./assets/b.png and ./assets/a.png.bak, x./assets/a.png ./assets/a.png\\ b ./assets/b.png"
        )
        XCTAssertEqual(TextBundle.linkPath(forAssetName: "my photo.png"), "./assets/my\\ photo.png")
        XCTAssertEqual(
            TextBundle.replacingLinks(in: "- ./assets/my\\ photo.png @today", renames: [TextBundle.linkPath(forAssetName: "my photo.png"): "./assets/photo.png"]),
            "- ./assets/photo.png @today"
        )
    }

    func testRewriteOnDiskKeepsAssetsAndForeignFiles() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("TextBundleTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let url = directory.appendingPathComponent("doc.taskpaperd")
        try FileManager.default.createDirectory(at: url.appendingPathComponent("assets"), withIntermediateDirectories: true)
        try Data("one:\n".utf8).write(to: url.appendingPathComponent("text.taskpaper"))
        try Data("png".utf8).write(to: url.appendingPathComponent("assets/a.png"))
        try Data("css".utf8).write(to: url.appendingPathComponent("style.css"))

        let bundle = try TextBundle(fileWrapper: FileWrapper(url: url))
        let destination = directory.appendingPathComponent("copy.taskpaperd")
        try bundle.fileWrapper(replacingTextData: Data("two:\n".utf8), creatorIdentifier: "test").write(to: destination, options: [], originalContentsURL: url)

        XCTAssertEqual(try TextBundle.readTextData(atPackageURL: destination), Data("two:\n".utf8))
        XCTAssertEqual(try Data(contentsOf: destination.appendingPathComponent("assets/a.png")), Data("png".utf8))
        XCTAssertEqual(try Data(contentsOf: destination.appendingPathComponent("style.css")), Data("css".utf8))
    }
}
