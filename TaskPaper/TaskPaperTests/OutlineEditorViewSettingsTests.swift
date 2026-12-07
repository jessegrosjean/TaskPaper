//
//  OutlineEditorViewSettingsTests.swift
//  TaskPaperTests
//

@testable import TaskPaper
import XCTest

@MainActor
final class OutlineEditorViewSettingsTests: XCTestCase {
    func testTextSettingsFollowPreferences() {
        let defaults = UserDefaults.standard
        let original = defaults.object(forKey: BSmartQuotes)
        defer { defaults.set(original, forKey: BSmartQuotes) }

        let editorView = OutlineEditorView(frame: .zero, textContainer: nil)
        defaults.set(true, forKey: BSmartQuotes)
        XCTAssertTrue(editorView.isAutomaticQuoteSubstitutionEnabled)
        defaults.set(false, forKey: BSmartQuotes)
        XCTAssertFalse(editorView.isAutomaticQuoteSubstitutionEnabled)
    }

    func testDefaultsKeyPathsMatchTheirKeys() {
        let defaults = UserDefaults.standard
        let original = defaults.object(forKey: BTextReplacement)
        defer { defaults.set(original, forKey: BTextReplacement) }
        defaults.set(true, forKey: BTextReplacement)
        XCTAssertTrue(defaults.BTextReplacement)
        defaults.set(false, forKey: BTextReplacement)
        XCTAssertFalse(defaults.BTextReplacement)
    }
}
