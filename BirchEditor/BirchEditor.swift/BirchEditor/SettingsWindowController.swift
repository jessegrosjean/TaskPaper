//
//  SettingsWindowController.swift
//  BirchEditor
//

import AppKit
import SwiftUI

/// Hosts `SettingsView` in an AppKit window, since the app has no SwiftUI
/// `App` to host a Settings scene.
@MainActor
final class SettingsWindowController: NSWindowController {
    static let shared = SettingsWindowController()

    init() {
        let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: SettingsLayout.width, height: 400), styleMask: [.titled, .closable, .miniaturizable], backing: .buffered, defer: false)
        window.isReleasedWhenClosed = false
        // Restored on launch, it would open in front of documents.
        window.isRestorable = false
        window.collectionBehavior = [.fullScreenAuxiliary, .moveToActiveSpace]
        super.init(window: window)

        // Without .preferredContentSize the window doesn't size to the pane.
        let hostingController = NSHostingController(rootView: SettingsView())
        hostingController.sizingOptions = [.preferredContentSize]
        window.contentViewController = hostingController
        // After the content, which would clear it.
        window.title = NSLocalizedString("Settings", comment: "window title")
        window.center()
        window.setFrameAutosaveName("SettingsWindow")
    }

    @available(*, unavailable)
    required init?(coder _: NSCoder) {
        fatalError("SettingsWindowController isn't loaded from a nib")
    }

    func show() {
        showWindow(nil)
    }
}
