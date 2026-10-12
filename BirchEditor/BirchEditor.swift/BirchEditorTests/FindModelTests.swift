//
//  FindModelTests.swift
//  BirchEditorTests
//

@testable import BirchEditorCore
import BirchOutline
@testable import TaskPaper
import XCTest

@MainActor
class FindModelTests: XCTestCase {
    var outline: OutlineType!
    var outlineEditor: OutlineEditor!
    var viewController: OutlineEditorViewController!
    var model: FindModel!
    // Keeps tests off the system find pasteboard.
    var findPasteboard: NSPasteboard!

    @MainActor
    override func setUp() async throws {
        outline = BirchEditor.createTaskPaperOutline("""
        Inbox:
        \t- alpha task
        \t\t- needle one deep
        \t\t\t- nested child
        \t- beta task
        Project B:
        \t- gamma
        \t\t- delta
        \t\t\t- Needle two deeper
        \t- epsilon
        """)
        outlineEditor = BirchEditor.createOutlineEditor(outline) as? OutlineEditor
        // Selection lives in the text view, so the editor needs one.
        let storyboard = NSStoryboard(name: "OutlineEditorView", bundle: Bundle(for: OutlineEditorViewController.self))
        viewController = storyboard.instantiateController(withIdentifier: "Outline Editor View Controller") as? OutlineEditorViewController
        viewController.outlineEditor = outlineEditor
        _ = outlineEditor.evaluateScript("function(editor) { editor.setCollapsed(editor.outline.root.descendants); editor.moveSelectionToRange(0, 0); }", withOptions: nil)
        findPasteboard = NSPasteboard.withUniqueName()
        model = FindModel(findPasteboard: findPasteboard)
        model.outlineEditor = outlineEditor
    }

    @MainActor
    override func tearDown() async throws {
        model = nil
        findPasteboard.releaseGlobally()
        findPasteboard = nil
        viewController.outlineEditor = nil
        viewController = nil
        outlineEditor = nil
        outline = nil
    }

    var displayedText: String {
        outlineEditor.textStorage.string
    }

    var selectedText: String {
        (displayedText as NSString).substring(with: outlineEditor.selectedRange)
    }

    var bodies: String {
        outlineEditor.evaluateScript("function(editor) { return editor.outline.root.descendants.map(function(each) { return each.bodyString; }).join('|'); }", withOptions: nil) as? String ?? ""
    }

    func testFindNextRevealsFoldedMatch() {
        XCTAssertEqual(displayedText, "Inbox:\nProject B:\n")
        model.findText = "needle"
        XCTAssertTrue(model.findNext())
        XCTAssertEqual(selectedText, "needle")
        XCTAssertTrue(displayedText.contains("- needle one deep"))
        XCTAssertFalse(displayedText.contains("nested child"))
    }

    func testFindNextAndPreviousWrap() {
        model.findText = "needle"
        model.findNext()
        XCTAssertEqual(selectedText, "needle")
        model.findNext()
        XCTAssertEqual(selectedText, "Needle")
        model.findNext()
        XCTAssertEqual(selectedText, "needle")
        model.findPrevious()
        XCTAssertEqual(selectedText, "Needle")
    }

    func testMatchCaseAndWholeWord() {
        model.isPanelVisible = true
        model.findText = "needle"
        XCTAssertEqual(model.matchCount, 2)
        model.options = [.matchCase]
        XCTAssertEqual(model.matchCount, 1)
        model.options = [.matchWholeWord]
        model.findText = "need"
        XCTAssertEqual(model.matchCount, 0)
    }

    func testSearchAsYouTypeRestoresAnchor() {
        model.isPanelVisible = true
        model.findText = "nee"
        XCTAssertEqual(selectedText, "nee")
        model.findText = "neex"
        XCTAssertEqual(outlineEditor.selectedRange, NSRange(location: 0, length: 0))
    }

    func testReplaceSelectedMatchThenFindNext() {
        model.findText = "needle"
        model.replaceText = "pin"
        model.findNext()
        XCTAssertTrue(model.replace())
        XCTAssertTrue(bodies.contains("- pin one deep"))
        XCTAssertEqual(selectedText, "Needle")
    }

    func testReplaceAllKeepsFoldedItemsAndUndoesOnce() {
        model.findText = "needle"
        model.replaceText = "pin"
        XCTAssertEqual(model.replaceAll(), 2)
        XCTAssertTrue(bodies.contains("- pin one deep"))
        XCTAssertTrue(bodies.contains("- pin two deeper"))
        XCTAssertEqual(displayedText, "Inbox:\nProject B:\n")
        outline.undo()
        XCTAssertTrue(bodies.contains("- needle one deep"))
        XCTAssertTrue(bodies.contains("- Needle two deeper"))
    }

    func testRegexReplaceUsesGroups() {
        model.options = [.useRegularExpression]
        model.findText = "(\\w+) task"
        model.replaceText = "$1 job"
        XCTAssertEqual(model.replaceAll(), 2)
        XCTAssertTrue(bodies.contains("- alpha job"))
        XCTAssertTrue(bodies.contains("- beta job"))
    }

    func testScopeFollowsFocusedItem() {
        outlineEditor.focusedItem = outline.root.children[1]
        model.findText = "needle"
        model.findNext()
        XCTAssertEqual(selectedText, "Needle")
        model.findNext()
        XCTAssertEqual(selectedText, "Needle")
    }
}
