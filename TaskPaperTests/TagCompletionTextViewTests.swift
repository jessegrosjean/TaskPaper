//
//  TagCompletionTextViewTests.swift
//  TaskPaperTests
//

@testable import TaskPaper
import XCTest

@MainActor
final class TagCompletionTextViewTests: XCTestCase {
    private func completionRange(_ text: String, caret: Int, lead: String? = "@") -> NSRange {
        let textView = TagCompletionTextView(frame: .zero)
        textView.wordRangeLeadExtensionCharacters = lead.map { CharacterSet(charactersIn: $0) }
        textView.string = text
        textView.setSelectedRange(NSRange(location: caret, length: 0))
        return textView.rangeForUserCompletion
    }

    func testIncludesLeadingAtAfterWhitespace() {
        XCTAssertEqual(completionRange("buy @to", caret: 7), NSRange(location: 4, length: 3))
        XCTAssertEqual(completionRange("@to", caret: 3), NSRange(location: 0, length: 3))
    }

    func testIgnoresAtInsideAWord() {
        XCTAssertEqual(completionRange("me@to", caret: 5), NSRange(location: 3, length: 2))
    }

    func testIgnoresAtWithoutLeadCharacters() {
        XCTAssertEqual(completionRange("buy @to", caret: 7, lead: nil), NSRange(location: 5, length: 2))
    }

    func testEmptyUnlessCaretEndsAWord() {
        XCTAssertEqual(completionRange("buy @today", caret: 7).length, 0)
        XCTAssertEqual(completionRange("buy @to now", caret: 7), NSRange(location: 4, length: 3))
    }

    func testSearchFieldEditorMatchesTheStandardFieldEditor() throws {
        let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 300, height: 100), styleMask: [.titled], backing: .buffered, defer: true)
        let standard = try XCTUnwrap(window.fieldEditor(true, for: nil) as? NSTextView)
        let controller = OutlineEditorWindowController()
        let searchEditor = try XCTUnwrap(controller.windowWillReturnFieldEditor(window, to: SearchBarSearchField()) as? TagCompletionTextView)
        XCTAssertTrue(searchEditor.isFieldEditor)
        XCTAssertEqual(searchEditor.textContainer?.lineFragmentPadding, standard.textContainer?.lineFragmentPadding)
        XCTAssertEqual(searchEditor.textContainer?.widthTracksTextView, standard.textContainer?.widthTracksTextView)
        XCTAssertEqual(searchEditor.textContainer?.size, standard.textContainer?.size)
        XCTAssertNil(controller.windowWillReturnFieldEditor(window, to: NSTextField()), "other fields keep the standard editor")
    }

    func testEditorHidesLinksAndAttachmentsFromAccessibility() {
        let editorView = OutlineEditorView(frame: .zero, textContainer: nil)
        for name in ["accessibilityTextLinks", "accessibilityAttachments"] {
            let selector = NSSelectorFromString(name)
            XCTAssertTrue(editorView.responds(to: selector))
            XCTAssertNil(editorView.perform(selector)?.takeUnretainedValue())
        }
    }
}
