//
//  StyleSheetTests.swift
//  Birch
//
//  Created by Jesse Grosjean on 6/9/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

@testable import BirchEditorCore
import BirchOutline
import JavaScriptCore
@testable import TaskPaper
import XCTest

@MainActor
class StyleSheetTests: XCTestCase {
    var styleSheet: StyleSheet?
    weak var weakStyleSheet: StyleSheet?

    // The async overrides may add @MainActor isolation (callers await),
    // which puts setup/teardown on the main actor alongside the tests.
    @MainActor
    override func setUp() async throws {
        styleSheet = StyleSheet(source: nil, scriptContext: BirchOutline.sharedContext)
        weakStyleSheet = styleSheet
    }

    @MainActor
    override func tearDown() async throws {
        styleSheet = nil
        XCTAssertNil(weakStyleSheet)
    }

    func testComputeStyleKeyForElement() {
        let computedStyle = styleSheet?.computedStyleForElement(["tagName": "window"])
        XCTAssertNotNil(computedStyle)
        XCTAssertNil(computedStyle?.allValues[NSAttributedString.Key("missingkey")])
    }

    func testBundledStyleSheets() {
        let urls = Bundle.main.urls(forResourcesWithExtension: "less", subdirectory: "StyleSheets") ?? []
        XCTAssertFalse(urls.isEmpty)

        let base = StyleSheet(source: baseStyleSheetURL, scriptContext: BirchOutline.sharedContext)
        let baseBackground = base.computedStyleForElement("editor").allValues[.backgroundColor] as? NSColor

        for each in urls {
            let styleSheet = StyleSheet(source: each, scriptContext: BirchOutline.sharedContext)
            let background = styleSheet.computedStyleForElement("editor").allValues[.backgroundColor] as? NSColor
            let project = styleSheet.computedStyleForElement(["tagName": "item", "attributes": ["data-type": "project"]])
            XCTAssertNotNil(background, each.lastPathComponent)
            XCTAssertNotEqual(background, baseBackground, each.lastPathComponent)
            XCTAssertNotNil(project.allValues[.foregroundColor], each.lastPathComponent)
        }
    }
}
