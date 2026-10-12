//
//  QuickEntry.swift
//  TaskPaper
//
//  A floating TaskPaper editor that takes new items without activating the
//  app, shown with File ▸ Quick Entry or a global shortcut set in Settings.
//

import BirchOutline
import Carbon.HIToolbox
import Cocoa
import UniformTypeIdentifiers

let BQuickEntryShortcut = "BQuickEntryShortcut"
let BQuickEntryInboxBookmark = "BQuickEntryInboxBookmark"
let BQuickEntryDraft = "BQuickEntryDraft"

@MainActor
final class QuickEntryController: NSObject, NSWindowDelegate, NSMenuItemValidation {
    static let shared = QuickEntryController()

    private var hotKey: GlobalHotKey?
    private var panel: QuickEntryPanel?

    func setup() {
        updateHotKey()
        addMenuItems()
        NotificationCenter.default.addObserver(forName: NSApplication.willTerminateNotification, object: nil, queue: .main) { _ in
            MainActor.assumeIsolated {
                QuickEntryController.shared.panel?.quickEntryViewController.saveDraft()
            }
        }
    }

    /// Off while Settings records a shortcut, so the current one records too.
    var isRecordingShortcut = false {
        didSet {
            updateHotKey()
        }
    }

    func updateHotKey() {
        hotKey = nil
        guard !isRecordingShortcut, let shortcut = QuickEntryShortcut.saved else {
            return
        }
        hotKey = GlobalHotKey(keyCode: shortcut.keyCode, modifiers: shortcut.modifiers) { [weak self] in
            self?.toggle()
        }
    }

    @objc func showQuickEntry(_: Any?) {
        show()
    }

    /// Makes the main window's document the inbox.
    @objc func useAsQuickEntryInbox(_: Any?) {
        guard let url = NSDocumentController.shared.currentDocument?.fileURL else {
            return
        }
        do {
            try QuickEntryInbox.set(url)
        } catch {
            NSApp.presentError(error)
        }
    }

    func toggle() {
        if let panel, panel.isKeyWindow {
            panel.orderOut(nil)
        } else {
            show()
        }
    }

    func show() {
        let panel = self.panel ?? makePanel()
        if !panel.isVisible {
            position(panel)
            refreshProjects(panel.quickEntryViewController)
        }
        panel.orderFrontRegardless()
        panel.makeKey()
        panel.makeFirstResponder(panel.quickEntryViewController.editorViewController.outlineEditorView)
    }

    private func makePanel() -> QuickEntryPanel {
        let viewController = QuickEntryViewController()
        viewController.addHandler = { text, project in
            guard let url = QuickEntryInbox.url else {
                throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: NSLocalizedString("Open a document and choose File ▸ Use as Quick Entry Inbox.", comment: "quick entry error"))
            }
            try await Self.add(text, to: project, inInboxAt: url)
        }
        let panel = QuickEntryPanel(contentViewController: viewController)
        panel.delegate = self
        self.panel = panel
        return panel
    }

    /// Centered in the upper part of the screen with the mouse, like Spotlight.
    private func position(_ panel: NSPanel) {
        let mouse = NSEvent.mouseLocation
        guard let visible = (NSScreen.screens.first { NSMouseInRect(mouse, $0.frame, false) } ?? NSScreen.main)?.visibleFrame else {
            return
        }
        let size = panel.frame.size
        panel.setFrameOrigin(NSPoint(x: visible.midX - size.width / 2, y: visible.maxY - visible.height / 4 - size.height))
    }

    private func refreshProjects(_ viewController: QuickEntryViewController) {
        guard let url = QuickEntryInbox.url else {
            viewController.showNoInbox()
            return
        }
        let name = url.deletingPathExtension().lastPathComponent
        viewController.showProjects([.inbox], in: name)
        Task {
            viewController.showProjects((try? await Self.projects(inInboxAt: url)) ?? [.inbox], in: name)
        }
    }

    /// The document's projects in outline order, with its Inbox project (or a
    /// stand-in that adding creates) as the one with a nil ref. An open
    /// document is read live. A closed one is read from its file, so its refs
    /// are item paths, which still match once it's opened.
    static func projects(inInboxAt url: URL) async throws -> [QuickEntryProject] {
        let host = AutomationHost.shared
        var params: [String: Any] = ["type": "project", "limit": 10000]
        let isOpen: Bool
        let result: Any
        if let document = NSDocumentController.shared.document(for: url) as? OutlineDocument {
            isOpen = true
            params["document"] = host.key(of: document)
            result = try await host.handle(method: "items.find", params: params)
        } else {
            isOpen = false
            let outline = BirchEditor.createTaskPaperOutline(try String(contentsOf: url, encoding: .utf8)) as! Outline
            result = try host.script.dispatch("items.find", params: params, outline: outline.jsOutline)
        }

        var projects: [QuickEntryProject] = []
        var hasInbox = false
        for snapshot in (result as? [String: Any])?["items"] as? [[String: Any]] ?? [] {
            let title = snapshot["text"] as? String ?? ""
            let depth = (snapshot["depth"] as? Int ?? 1) - 1
            let path = snapshot["path"] as? String
            if !hasInbox, title == QuickEntryProject.inbox.title {
                hasInbox = true
                projects.append(QuickEntryProject(title: title, depth: depth, ref: nil))
            } else if isOpen, let id = snapshot["id"] as? String {
                projects.append(QuickEntryProject(title: title, depth: depth, ref: ["id": id, "path": path].compactMapValues { $0 }))
            } else if let path {
                projects.append(QuickEntryProject(title: title, depth: depth, ref: path))
            }
        }
        if !hasInbox {
            projects.insert(.inbox, at: 0)
        }
        return projects
    }

    /// Adds under the project ref, or to the Inbox project when it's nil. A
    /// document that isn't open is opened without a window, saved and closed.
    static func add(_ text: String, to project: Any? = nil, inInboxAt url: URL) async throws {
        let host = AutomationHost.shared
        let controller = NSDocumentController.shared
        let wasOpen = controller.document(for: url) as? OutlineDocument
        let document: OutlineDocument
        if let wasOpen {
            document = wasOpen
        } else {
            let (opened, _) = try await controller.openDocument(withContentsOf: url, display: false)
            guard let outlineDocument = opened as? OutlineDocument else {
                opened.close()
                throw AutomationFailure(code: AutomationErrorCode.invalidParams, message: "\(url.lastPathComponent) isn't a TaskPaper document")
            }
            document = outlineDocument
        }
        do {
            var params: [String: Any] = ["document": host.key(of: document), "text": text]
            if let project {
                params["parent"] = project
            }
            _ = try await host.handle(method: project == nil ? "items.addToInbox" : "items.create", params: params)
            if wasOpen == nil {
                try await host.save(document)
                document.close()
            }
        } catch {
            if wasOpen == nil {
                document.close()
            }
            throw error
        }
    }

    private func addMenuItems() {
        let newDocument = #selector(NSDocumentController.newDocument(_:))
        guard let fileMenu = NSApp.mainMenu?.items.compactMap(\.submenu).first(where: { $0.indexOfItem(withTarget: nil, andAction: newDocument) >= 0 }) else {
            return
        }
        let index = fileMenu.indexOfItem(withTarget: nil, andAction: newDocument) + 1
        let items = [
            NSMenuItem(title: NSLocalizedString("Quick Entry", comment: "menu item"), action: #selector(showQuickEntry(_:)), keyEquivalent: ""),
            NSMenuItem(title: NSLocalizedString("Use as Quick Entry Inbox", comment: "menu item"), action: #selector(useAsQuickEntryInbox(_:)), keyEquivalent: ""),
        ]
        for (offset, item) in items.enumerated() {
            item.target = self
            fileMenu.insertItem(item, at: index + offset)
        }
    }

    // MARK: - NSWindowDelegate, NSMenuItemValidation

    /// Clicking elsewhere closes the panel and keeps the draft.
    func windowDidResignKey(_ notification: Notification) {
        guard let panel = notification.object as? NSPanel, panel.attachedSheet == nil else {
            return
        }
        panel.orderOut(nil)
    }

    func validateMenuItem(_ menuItem: NSMenuItem) -> Bool {
        guard menuItem.action == #selector(useAsQuickEntryInbox(_:)) else {
            return true
        }
        let url = NSDocumentController.shared.currentDocument?.fileURL
        menuItem.state = url != nil && url == QuickEntryInbox.url ? .on : .off
        return url != nil
    }
}

/// A project in the picker. A nil ref means the Inbox project.
struct QuickEntryProject {
    static var inbox: QuickEntryProject {
        QuickEntryProject(title: "Inbox", depth: 0, ref: nil)
    }

    let title: String
    let depth: Int
    let ref: Any?
}

/// The inbox document, kept as a security-scoped bookmark so the sandboxed
/// build can open it without the user.
@MainActor
enum QuickEntryInbox {
    private static var accessedURL: URL?

    static var url: URL? {
        guard let data = userDefaults.data(forKey: BQuickEntryInboxBookmark) else {
            return nil
        }
        var isStale = false
        guard let url = try? URL(resolvingBookmarkData: data, options: .withSecurityScope, relativeTo: nil, bookmarkDataIsStale: &isStale) else {
            return nil
        }
        if isStale {
            try? set(url)
        }
        // Access lasts for the session, since the document may stay open.
        if url != accessedURL, url.startAccessingSecurityScopedResource() {
            accessedURL = url
        }
        return url
    }

    static func set(_ url: URL) throws {
        let data = try url.bookmarkData(options: .withSecurityScope, includingResourceValuesForKeys: nil, relativeTo: nil)
        userDefaults.set(data, forKey: BQuickEntryInboxBookmark)
        NotificationCenter.default.post(name: didChangeNotification, object: nil)
    }

    static let didChangeNotification = Notification.Name("QuickEntryInboxDidChange")
}

/// Settings' inbox row: a Choose Inbox… button and the inbox's file name.
final class QuickEntryInboxField: NSView {
    private let nameLabel = NSTextField(labelWithString: "")
    private var observer: (any NSObjectProtocol)?

    override init(frame frameRect: NSRect) {
        super.init(frame: frameRect)
        commonInit()
    }

    required init?(coder: NSCoder) {
        super.init(coder: coder)
        commonInit()
    }

    isolated deinit {
        observer.map(NotificationCenter.default.removeObserver)
    }

    private func commonInit() {
        let chooseButton = NSButton(title: NSLocalizedString("Choose Inbox…", comment: "quick entry settings button"), target: self, action: #selector(choose(_:)))
        nameLabel.lineBreakMode = .byTruncatingMiddle
        nameLabel.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        let stack = NSStackView(views: [chooseButton, nameLabel])
        stack.orientation = .horizontal
        stack.alignment = .firstBaseline
        stack.spacing = 8
        stack.translatesAutoresizingMaskIntoConstraints = false
        addSubview(stack)
        NSLayoutConstraint.activate([
            stack.topAnchor.constraint(equalTo: topAnchor),
            stack.bottomAnchor.constraint(equalTo: bottomAnchor),
            stack.leadingAnchor.constraint(equalTo: leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: trailingAnchor),
        ])
        observer = NotificationCenter.default.addObserver(forName: QuickEntryInbox.didChangeNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated {
                self?.update()
            }
        }
        update()
    }

    private func update() {
        let url = QuickEntryInbox.url
        nameLabel.stringValue = url?.lastPathComponent ?? NSLocalizedString("No inbox chosen", comment: "quick entry settings")
        nameLabel.textColor = url == nil ? .secondaryLabelColor : .labelColor
        nameLabel.toolTip = url?.path
    }

    @objc private func choose(_: Any?) {
        guard let window else {
            return
        }
        let panel = NSOpenPanel()
        panel.allowedContentTypes = [UTType("com.taskpaper.text"), .plainText].compactMap { $0 }
        panel.directoryURL = QuickEntryInbox.url?.deletingLastPathComponent()
        panel.message = NSLocalizedString("Choose the document Quick Entry adds to.", comment: "quick entry inbox open panel")
        panel.prompt = NSLocalizedString("Choose", comment: "quick entry inbox open panel button")
        Task {
            guard await panel.beginSheetModal(for: window) == .OK, let url = panel.url else {
                return
            }
            do {
                try QuickEntryInbox.set(url)
            } catch {
                NSApp.presentError(error)
            }
        }
    }
}

final class QuickEntryPanel: NSPanel {
    init(contentViewController: QuickEntryViewController) {
        super.init(contentRect: NSRect(x: 0, y: 0, width: 560, height: 180), styleMask: [.nonactivatingPanel, .titled, .fullSizeContentView, .resizable], backing: .buffered, defer: true)
        self.contentViewController = contentViewController
        isFloatingPanel = true
        level = .floating
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        hidesOnDeactivate = false
        becomesKeyOnlyIfNeeded = false
        isReleasedWhenClosed = false
        isMovableByWindowBackground = true
        titlebarAppearsTransparent = true
        titleVisibility = .hidden
        for button in [NSWindow.ButtonType.closeButton, .miniaturizeButton, .zoomButton] {
            standardWindowButton(button)?.isHidden = true
        }
    }

    var quickEntryViewController: QuickEntryViewController {
        contentViewController as! QuickEntryViewController
    }

    override var canBecomeKey: Bool {
        true
    }

    override var canBecomeMain: Bool {
        false
    }

    /// ⌥⌘P, Go to Project in document windows, opens the project picker.
    override func performKeyEquivalent(with event: NSEvent) -> Bool {
        if event.modifierFlags.intersection(.deviceIndependentFlagsMask) == [.command, .option], event.charactersIgnoringModifiers == "p" {
            quickEntryViewController.pickProject(nil)
            return true
        }
        return super.performKeyEquivalent(with: event)
    }

    override func orderOut(_ sender: Any?) {
        super.orderOut(sender)
        quickEntryViewController.saveDraft()
    }

    /// The editor turns Escape into completion, so close here first, unless
    /// an input method is composing.
    override func sendEvent(_ event: NSEvent) {
        if event.type == .keyDown, Int(event.keyCode) == kVK_Escape, event.modifierFlags.intersection(.deviceIndependentFlagsMask).isEmpty, (firstResponder as? NSTextView)?.hasMarkedText() != true {
            orderOut(nil)
            return
        }
        super.sendEvent(event)
    }
}

final class QuickEntryViewController: NSViewController {
    private static let emptyText = "- "

    let editorViewController = NSStoryboard(name: "OutlineEditorView", bundle: nil).instantiateController(withIdentifier: "Outline Editor View Controller") as! OutlineEditorViewController
    var addHandler: ((String, Any?) async throws -> Void)?
    private let addToLabel = NSTextField(labelWithString: NSLocalizedString("Add to", comment: "quick entry label before the project picker"))
    private let projectsButton = NSPopUpButton(frame: .zero, pullsDown: false)
    private let documentLabel = NSTextField(labelWithString: "")

    func showProjects(_ projects: [QuickEntryProject], in documentName: String) {
        let menu = NSMenu()
        for project in projects {
            let item = NSMenuItem(title: project.title, action: nil, keyEquivalent: "")
            item.indentationLevel = min(project.depth, 15)
            item.representedObject = project.ref
            menu.addItem(item)
        }
        projectsButton.menu = menu
        projectsButton.selectItem(at: projects.firstIndex { $0.ref == nil } ?? 0)
        documentLabel.stringValue = String(localized: "in \(documentName)", comment: "quick entry label after the project picker; the argument is a document name")
        addToLabel.isHidden = false
        projectsButton.isHidden = false
    }

    func showNoInbox() {
        documentLabel.stringValue = NSLocalizedString("Choose an inbox: open a document and choose File ▸ Use as Quick Entry Inbox", comment: "quick entry destination")
        addToLabel.isHidden = true
        projectsButton.isHidden = true
    }

    @objc func pickProject(_: Any?) {
        if !projectsButton.isHidden {
            projectsButton.performClick(nil)
        }
    }

    var outlineEditor: OutlineEditorType? {
        editorViewController.outlineEditor
    }

    override func loadView() {
        let view = NSView(frame: NSRect(x: 0, y: 0, width: 560, height: 180))

        addChild(editorViewController)
        resetEditor(userDefaults.string(forKey: BQuickEntryDraft) ?? Self.emptyText)
        let editorView = editorViewController.view
        editorView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(editorView)

        for label in [addToLabel, documentLabel] {
            label.textColor = .secondaryLabelColor
            label.lineBreakMode = .byTruncatingTail
        }
        documentLabel.setContentHuggingPriority(.defaultLow, for: .horizontal)
        documentLabel.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        projectsButton.setContentCompressionResistancePriority(.defaultLow + 1, for: .horizontal)
        projectsButton.widthAnchor.constraint(lessThanOrEqualToConstant: 240).isActive = true
        let addButton = NSButton(title: NSLocalizedString("Add", comment: "quick entry button"), target: self, action: #selector(add(_:)))
        addButton.keyEquivalent = "\r"
        addButton.keyEquivalentModifierMask = .command
        let bar = NSStackView(views: [addToLabel, projectsButton, documentLabel, addButton])
        bar.orientation = .horizontal
        bar.distribution = .fill
        bar.spacing = 6
        bar.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(bar)

        NSLayoutConstraint.activate([
            editorView.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            editorView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            editorView.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            bar.topAnchor.constraint(equalTo: editorView.bottomAnchor, constant: 8),
            bar.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 12),
            bar.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -12),
            bar.bottomAnchor.constraint(equalTo: view.bottomAnchor, constant: -10),
        ])
        self.view = view
    }

    /// Starts over with the given text, which also drops the old undo history.
    private func resetEditor(_ text: String = QuickEntryViewController.emptyText) {
        let styleSheet = StyleSheet.sharedInstance
        let outlineEditor = BirchEditor.createOutlineEditor(BirchEditor.createTaskPaperOutline(text), styleSheet: styleSheet)
        editorViewController.outlineEditor = outlineEditor
        editorViewController.styleSheet = styleSheet
        outlineEditor.selectedRange = NSMakeRange((text as NSString).length, 0)
    }

    /// Keeps unadded text for the next launch.
    func saveDraft() {
        if let text = outlineEditor?.outline.serialize(nil), Self.hasContent(text) {
            userDefaults.set(text, forKey: BQuickEntryDraft)
        } else {
            userDefaults.removeObject(forKey: BQuickEntryDraft)
        }
    }

    @objc func add(_: Any?) {
        guard let text = outlineEditor?.outline.serialize(nil), Self.hasContent(text), let addHandler else {
            NSSound.beep()
            return
        }
        Task {
            do {
                try await addHandler(text, projectsButton.selectedItem?.representedObject)
                resetEditor()
                view.window?.orderOut(nil)
            } catch {
                let alert = NSAlert()
                alert.messageText = NSLocalizedString("Couldn't add the items", comment: "quick entry error")
                alert.informativeText = (error as? AutomationFailure)?.message ?? error.localizedDescription
                if let window = view.window {
                    alert.beginSheetModal(for: window, completionHandler: nil)
                }
            }
        }
    }

    /// False when every line is blank or an empty task.
    static func hasContent(_ text: String) -> Bool {
        let ignored = CharacterSet.whitespacesAndNewlines.union(CharacterSet(charactersIn: "-"))
        return !text.trimmingCharacters(in: ignored).isEmpty
    }

    // The document window's split view controller handles these.

    @IBAction func undo(_: Any?) {
        outlineEditor?.performCommand("outline-editor:undo", options: nil)
    }

    @IBAction func redo(_: Any?) {
        outlineEditor?.performCommand("outline-editor:redo", options: nil)
    }

    @IBAction func insertDate(_: NSMenuItem?) {
        outlineEditor?.performCommand("outline-editor:insert-date", options: nil)
    }
}
