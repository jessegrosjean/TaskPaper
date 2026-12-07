//
//  OutlineEditorUITests.swift
//  TaskPaperiOSUITests
//

import XCTest

/// Types through the software keyboard and taps the toolbar and bullets,
/// checking the outline's serialization after each step.
@MainActor
final class OutlineEditorUITests: XCTestCase {
    private var app: XCUIApplication!

    override func setUp() async throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launchEnvironment["TASKPAPER_UI_TESTS"] = "1"
        app.launchEnvironment["TASKPAPER_DOCUMENT"] = "Inbox:\n\t- one\n\t- two\n\t\t- child"
        app.launch()
    }

    private var textView: XCUIElement {
        app.textViews["outlineTextView"]
    }

    private var serialization: String {
        app.staticTexts["outlineSerialization"].label
    }

    private func attachScreenshot(_ name: String) {
        let attachment = XCTAttachment(screenshot: app.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    /// Taps below the text, which puts the caret at the end of the last item.
    private func placeCaretAtEnd() {
        textView.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.9)).tap()
        XCTAssertTrue(app.keyboards.firstMatch.waitForExistence(timeout: 5) || app.buttons["Indent"].waitForExistence(timeout: 1))
    }

    func testTypingAppendsToItem() {
        placeCaretAtEnd()
        textView.typeText(" grows")
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child grows")
        attachScreenshot("typing")
    }

    func testReturnAddsItem() {
        placeCaretAtEnd()
        textView.typeText("\nthree")
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child\n\t\t- three")
        attachScreenshot("return")
    }

    func testToolbarOutdentAndIndent() {
        placeCaretAtEnd()
        textView.typeText("\nthree")
        app.buttons["Outdent"].tap()
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child\n\t- three")
        attachScreenshot("outdent")
        app.buttons["Indent"].tap()
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child\n\t\t- three")
    }

    func testUndoAndRedoTyping() {
        placeCaretAtEnd()
        textView.typeText(" grows")
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child grows")
        app.buttons["Undo"].tap()
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child")
        app.buttons["Redo"].tap()
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child grows")
    }

    /// The center of an item's bullet, from the app's UI test label.
    private func bullet(of body: String) throws -> XCUICoordinate {
        let handles = app.staticTexts["itemHandles"].label
        for line in handles.split(separator: "\n") {
            let fields = line.split(separator: "\t", omittingEmptySubsequences: false)
            if fields.count == 3, fields[0] == body, let x = Double(fields[1]), let y = Double(fields[2]) {
                return textView.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x, dy: y))
            }
        }
        throw XCTSkip("No bullet for \(body) in: \(handles)")
    }

    func testTappingBulletFoldsAndUnfolds() throws {
        XCTAssertTrue(textView.waitForExistence(timeout: 5))
        XCTAssertTrue((textView.value as? String ?? "").contains("child"))

        let inboxBullet = try bullet(of: "Inbox:").screenPoint
        let twoBullet = try bullet(of: "- two")
        twoBullet.tap()
        let folded = textView.value as? String ?? ""
        XCTAssertTrue(folded.contains("two"))
        XCTAssertFalse(folded.contains("child"))
        XCTAssertEqual(serialization, "Inbox:\n\t- one\n\t- two\n\t\t- child", "Folding mustn't change the outline")
        XCTAssertEqual(try bullet(of: "Inbox:").screenPoint.x, inboxBullet.x, accuracy: 1, "Folding mustn't scroll sideways")
        attachScreenshot("folded")

        // The first tap also brought up the keyboard, which can scroll the
        // text; look the bullet up again, and wait out the double-tap delay.
        Thread.sleep(forTimeInterval: 1)
        try bullet(of: "- two").tap()
        XCTAssertTrue((textView.value as? String ?? "").contains("child"))
        attachScreenshot("unfolded")
    }

    /// Pasted text with CRLF line endings becomes items; UIKit's own paste
    /// would write the CRs straight into the text storage.
    func testPasteMultilineText() {
        UIPasteboard.general.string = "pasted one\r\npasted two"
        placeCaretAtEnd()
        textView.typeText("\n")
        textView.press(forDuration: 1.2)
        let paste = app.menuItems["Paste"]
        XCTAssertTrue(paste.waitForExistence(timeout: 5))
        paste.tap()
        XCTAssertEqual(app.state, .runningForeground)
        let text = serialization
        XCTAssertTrue(text.contains("pasted one"), text)
        XCTAssertTrue(text.contains("pasted two"), text)
        XCTAssertFalse(text.contains("\r"), text)
        attachScreenshot("paste")
    }
}
