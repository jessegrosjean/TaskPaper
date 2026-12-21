//
//  QuickEntryTests.swift
//  TaskPaperTests
//

import Carbon.HIToolbox
import AppIntents
@testable import TaskPaper
import SwiftUI
import XCTest

@MainActor
final class QuickEntryTests: XCTestCase {
    private var url: URL!

    override func setUp() async throws {
        url = FileManager.default.temporaryDirectory.appendingPathComponent("QuickEntryTests-\(UUID().uuidString).taskpaper")
        try write("Work:\n\t- x\n\tClients:\nHome:\n")
    }

    override func tearDown() async throws {
        if let document = NSDocumentController.shared.document(for: url) {
            document.updateChangeCount(.changeCleared)
            document.close()
        }
        try? FileManager.default.removeItem(at: url)
    }

    private func write(_ text: String) throws {
        try text.write(to: url, atomically: true, encoding: .utf8)
    }

    private func fileText() throws -> String {
        try String(contentsOf: url, encoding: .utf8)
    }

    func testAddsToAClosedInboxAndClosesIt() async throws {
        try await QuickEntryController.add("- new", inInboxAt: url)
        XCTAssertNil(NSDocumentController.shared.document(for: url))
        XCTAssertEqual(try fileText(), "Inbox:\n\t- new\nWork:\n\t- x\n\tClients:\nHome:\n")
    }

    func testAddsToAnOpenInboxAndLeavesItOpen() async throws {
        let document = try await AutomationHost.shared.open(path: url.path)
        try await QuickEntryController.add("- new", inInboxAt: url)
        XCTAssertTrue(NSDocumentController.shared.document(for: url) === document)
        XCTAssertTrue(document.isDocumentEdited)
        XCTAssertEqual(document.textContents, "Inbox:\n\t- new\nWork:\n\t- x\n\tClients:\nHome:\n")
    }

    func testProjectsOfAClosedInbox() async throws {
        let projects = try await QuickEntryController.projects(inInboxAt: url)
        XCTAssertEqual(projects.map(\.title), ["Inbox", "Work", "Clients", "Home"])
        XCTAssertEqual(projects.map(\.depth), [0, 0, 1, 0])
        XCTAssertNil(projects[0].ref)
        XCTAssertTrue(projects.dropFirst().allSatisfy { $0.ref is String }, "closed documents use item paths")
        XCTAssertNil(NSDocumentController.shared.document(for: url))

        try await QuickEntryController.add("- new", to: projects[2].ref, inInboxAt: url)
        XCTAssertEqual(try fileText(), "Work:\n\t- x\n\tClients:\n\t\t- new\nHome:\n")
    }

    func testProjectsOfAnOpenInbox() async throws {
        try write("Work:\n\tInbox: @focus\nHome:\n")
        let document = try await AutomationHost.shared.open(path: url.path)
        let projects = try await QuickEntryController.projects(inInboxAt: url)
        XCTAssertEqual(projects.map(\.title), ["Work", "Inbox", "Home"])
        XCTAssertNil(projects[1].ref)
        XCTAssertNotNil((projects[2].ref as? [String: String])?["id"])

        try await QuickEntryController.add("- new", to: projects[2].ref, inInboxAt: url)
        XCTAssertEqual(document.textContents, "Work:\n\tInbox: @focus\nHome:\n\t- new\n")
    }

    private func keyEvent(_ keyCode: Int, _ characters: String, _ flags: NSEvent.ModifierFlags) -> NSEvent {
        NSEvent.keyEvent(with: .keyDown, location: .zero, modifierFlags: flags, timestamp: 0, windowNumber: 0, context: nil, characters: characters, charactersIgnoringModifiers: characters, isARepeat: false, keyCode: UInt16(keyCode))!
    }

    func testShortcutFromEvent() {
        let space = QuickEntryShortcut(event: keyEvent(kVK_Space, " ", [.control, .option]))
        XCTAssertEqual(space, QuickEntryShortcut(keyCode: kVK_Space, modifiers: controlKey | optionKey, display: "⌃⌥Space"))
        XCTAssertEqual(QuickEntryShortcut(event: keyEvent(kVK_ANSI_K, "K", [.command, .shift]))?.display, "⇧⌘K")
        XCTAssertEqual(QuickEntryShortcut(event: keyEvent(kVK_F5, "", []))?.display, "F5")
        XCTAssertNil(QuickEntryShortcut(event: keyEvent(kVK_ANSI_K, "k", [])), "needs ⌘, ⌥ or ⌃")
        XCTAssertNil(QuickEntryShortcut(event: keyEvent(kVK_ANSI_K, "K", [.shift])))
    }

    func testSettingsHaveTheShortcutRecorder() {
        let view = NSHostingView(rootView: SettingsView())
        view.frame.size = view.fittingSize
        view.layoutSubtreeIfNeeded()
        func descendants(of view: NSView) -> [NSView] {
            view.subviews + view.subviews.flatMap(descendants)
        }
        #if QUICK_ENTRY
            XCTAssertEqual(descendants(of: view).filter { $0 is QuickEntryShortcutRecorder }.count, 1)
        #else
            XCTAssertEqual(descendants(of: view).filter { $0 is QuickEntryShortcutRecorder }.count, 0)
        #endif
    }

    #if QUICK_ENTRY
    func testAppShortcutProviderExposesQuickEntry() {
        XCTAssertEqual(TaskPaperAppShortcuts.appShortcuts.count, 1)
    }
    #endif

    func testDraftOutlivesThePanel() throws {
        let saved = userDefaults.object(forKey: BQuickEntryDraft)
        defer {
            userDefaults.set(saved, forKey: BQuickEntryDraft)
        }

        userDefaults.set("- draft @today", forKey: BQuickEntryDraft)
        let first = QuickEntryViewController()
        _ = first.view
        XCTAssertEqual(first.outlineEditor?.outline.serialize(nil), "- draft @today")
        XCTAssertEqual(first.outlineEditor?.selectedRange, NSMakeRange(14, 0))

        first.outlineEditor?.outline.reloadSerialization("- \n- ", options: nil)
        first.saveDraft()
        XCTAssertNil(userDefaults.object(forKey: BQuickEntryDraft), "empty tasks aren't a draft")
        let second = QuickEntryViewController()
        _ = second.view
        XCTAssertEqual(second.outlineEditor?.outline.serialize(nil), "- ")
    }

    func testHasContent() {
        XCTAssertFalse(QuickEntryViewController.hasContent("- \n\t- \n"))
        XCTAssertTrue(QuickEntryViewController.hasContent("- a"))
    }
}
