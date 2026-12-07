//
//  TaskPaperTests.swift
//  TaskPaperTests
//
//  Created by Jesse Grosjean on 8/21/16.
//
//

import AppKit
import BirchEditorCore
@testable import TaskPaper
import Testing

@MainActor
struct WindowLifecycleTests {
    @Test func closingDocumentReleasesWindowAndEditor() async throws {
        weak var weakDocument: TaskPaperDocument?
        weak var weakWindowController: OutlineEditorWindowController?
        weak var weakWindow: NSWindow?
        weak var weakOutlineEditor: OutlineEditorType?
        weak var weakSplitViewController: OutlineEditorSplitViewController?
        weak var weakSidebarViewController: OutlineSidebarViewController?
        weak var weakEditorViewController: OutlineEditorViewController?

        try autoreleasepool {
            let document = try #require(try NSDocumentController.shared.makeUntitledDocument(ofType: "com.taskpaper.text") as? TaskPaperDocument)
            document.makeWindowControllers()
            document.showWindows()

            let windowController = try #require(document.windowControllers.first as? OutlineEditorWindowController)
            let splitViewController = try #require(windowController.contentViewController as? OutlineEditorSplitViewController)
            weakDocument = document
            weakWindowController = windowController
            weakWindow = windowController.window
            weakOutlineEditor = windowController.outlineEditor
            weakSplitViewController = splitViewController
            weakSidebarViewController = splitViewController.sidebarViewController
            weakEditorViewController = splitViewController.outlineEditorViewController

            #expect(weakWindow?.isVisible == true)
            #expect(weakOutlineEditor != nil)
            document.close()
        }

        func allReleased() -> Bool {
            weakDocument == nil && weakWindowController == nil && weakWindow == nil && weakOutlineEditor == nil &&
                weakSplitViewController == nil && weakSidebarViewController == nil && weakEditorViewController == nil
        }
        for _ in 0 ..< 50 where !allReleased() {
            try await Task.sleep(for: .milliseconds(100))
        }

        #expect(weakDocument == nil)
        #expect(weakWindowController == nil)
        #expect(weakWindow == nil)
        #expect(weakOutlineEditor == nil)
        #expect(weakSplitViewController == nil)
        #expect(weakSidebarViewController == nil)
        #expect(weakEditorViewController == nil)
    }
}

// Serialized: openPalette() takes the first visible palette, which could be another test's.
@MainActor
@Suite(.serialized)
struct ChoicePaletteTests {
    let items: [ChoicePaletteItemType] = [
        ChoicePaletteItem(type: "command", title: "One"),
        ChoicePaletteItem(type: "command", title: "Two"),
    ]

    @Test func chooseReturnsPerformedItems() async throws {
        let choice = choose()
        let palette = try await openPalette()
        palette.choicePaletteViewController?.performChoicePaletteItem("tw", items: [items[1]])

        await choice.task?.value
        let result = try #require(choice.result)
        #expect(result.string == "tw")
        #expect(result.items.map(\.title) == ["Two"])
        #expect(palette.window?.isVisible == false)
    }

    @Test func chooseReturnsNilWhenDismissed() async throws {
        let choice = choose()
        let palette = try await openPalette()
        palette.choicePaletteViewController?.performChoicePaletteItem(nil, items: nil)

        await choice.task?.value
        #expect(choice.result == nil)
    }

    // Palette items aren't Sendable, so the result stays on the main actor.
    final class Choice {
        var task: Task<Void, Never>?
        var result: (string: String, items: [ChoicePaletteItemType])?
    }

    private func choose() -> Choice {
        let choice = Choice()
        let items = items
        choice.task = Task {
            choice.result = await ChoicePaletteWindowController.choose(nil, placeholder: "Test", items: items)
        }
        return choice
    }

    private func openPalette() async throws -> ChoicePaletteWindowController {
        for _ in 0 ..< 50 {
            if let palette = NSApp.windows.lazy.compactMap({ $0.windowController as? ChoicePaletteWindowController }).first(where: { $0.window?.isVisible == true }) {
                return palette
            }
            try await Task.sleep(for: .milliseconds(20))
        }
        throw PaletteNotShown()
    }

    private struct PaletteNotShown: Error {}
}

/// Pins: the feed always tags previews, so an untagged entry for this build is a release.
struct PreviewReleaseStatusTests {
    /// A final alone in the feed, as right after it retires its previews.
    @Test func anUntaggedEntryAloneIsARelease() {
        let feed = [(version: "488", channel: String?.none)]
        #expect(PreviewRelease.status(ofBuild: "488", in: feed) == false)
    }

    @Test func anUntaggedEntryAmongUntaggedOnesIsARelease() {
        let feed = [
            (version: "490", channel: String?.none),
            (version: "489", channel: String?.none),
            (version: "488", channel: String?.none),
        ]
        #expect(PreviewRelease.status(ofBuild: "489", in: feed) == false)
    }

    @Test func anUntaggedEntryBesideATaggedOneIsARelease() {
        let feed = [
            (version: "489", channel: "preview"),
            (version: "488", channel: String?.none),
        ]
        #expect(PreviewRelease.status(ofBuild: "488", in: feed) == false)
    }

    @Test func aTaggedEntryIsAPreview() {
        let feed = [
            (version: "489", channel: "preview"),
            (version: "488", channel: String?.none),
        ]
        #expect(PreviewRelease.status(ofBuild: "489", in: feed) == true)
    }

    /// A build missing from the feed with an older entry present is a pulled preview.
    @Test func aBuildMissingFromTheFeedWithAnOlderOnePresentIsAPreview() {
        let feed = [(version: "487", channel: String?.none)]
        #expect(PreviewRelease.status(ofBuild: "488", in: feed) == true)
    }

    /// Missing with nothing older is no evidence either way.
    @Test func aBuildMissingFromTheFeedWithNothingOlderSaysNothing() {
        let feed = [(version: "489", channel: String?.none)]
        #expect(PreviewRelease.status(ofBuild: "488", in: feed) == nil)
        #expect(PreviewRelease.status(ofBuild: "488", in: []) == nil)
    }

    @Test func theChannelIsOneString() {
        #expect(PreviewRelease.channel == "preview")
    }

    /// Store builds have no updater to lower the flag.
    @MainActor @Test func storeBuildsAreNeverPreviews() {
        #expect(NSApp.isPreview == false)
    }
}
