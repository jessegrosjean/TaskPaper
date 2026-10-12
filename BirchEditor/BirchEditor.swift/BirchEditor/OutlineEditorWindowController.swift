//
//  OutlineEditorWindowController.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/1/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchOutline
import Cocoa

class OutlineEditorWindowController: NSWindowController, OutlineEditorHolderType {
    
    var pathMonitor: PathMonitor?
    var styleSheetUpdateDebouncer: Debouncer?
    var sidebarSelectionDisposable: DisposableType?
    var outlineEditorSerializedRestorableState: String?
    var windowAutosaveName: NSWindow.FrameAutosaveName = ""
    // var showTitlebarDebouncer: Debouncer?
    // var hideTitlebarDebouncer: Debouncer?
    private var searchFieldEditor: TagCompletionTextView?

    var styleSheet: StyleSheet? = StyleSheet.sharedInstance {
        didSet {
            pathMonitor?.stopMonitoring()
            pathMonitor = nil

            styleSheetUpdateDebouncer?.cancel()
            styleSheetUpdateDebouncer = nil

            if let styleSheet = styleSheet {
                styleSheetUpdateDebouncer = Debouncer(delay: 0.1) { [weak self] in
                    if let pathMonitor = self?.pathMonitor {
                        self?.styleSheet = BirchEditor.createStyleSheet(pathMonitor.URL)
                    }
                }

                if FileManager.default.fileExists(atPath: styleSheet.source.path) {
                    pathMonitor = PathMonitor(URL: styleSheet.source, callback: { [weak self] in
                        DispatchQueue.main.async {
                            self?.styleSheetUpdateDebouncer?.call()
                        }
                    })
                    pathMonitor?.startFileMonitoring()
                }
            }

            contentViewController?.sendStyleSheetToSelfAndDescendentHolders(styleSheet)

            if let window = window, let computedStyle = styleSheet?.computedStyleForElement("window") {
                window.appearance = computedStyle.allValues[.appearance] as? NSAppearance ?? nil // NSAppearance(named: NSAppearance)
            }
        }
    }

    var outlineEditor: OutlineEditorType? {
        didSet {
            contentViewController?.sendToOutlineEditorToSelfAndDescendentHolders(outlineEditor)
            sidebarSelectionDisposable?.dispose()
            sidebarSelectionDisposable = outlineEditor?.outlineSidebar?.onDidChangeSelection { [weak self] in
                self?.synchronizeWindowTitleWithDocumentName()
                self?.contentViewController?.view.needsUpdateConstraints = true
            }
        }
    }

    override var document: AnyObject? {
        didSet {
            if let document = document as? OutlineDocument {
                let newStyleSheet = BirchEditor.createStyleSheet(nil)
                outlineEditor = BirchEditor.createOutlineEditor(document.outline, styleSheet: newStyleSheet)
                styleSheet = newStyleSheet
            } else {
                outlineEditor = nil
            }
        }
    }

    override func windowDidLoad() {
        super.windowDidLoad()


        if let window = window {
            shouldCascadeWindows = false
            window.setFrameAutosaveName("WorkspaceWindow")
            if let mainWindow = NSApp.mainWindow {
                let cascadingPoint = mainWindow.cascadeTopLeft(from: NSZeroPoint)
                
                window.cascadeTopLeft(from: cascadingPoint)
            }
            
            userDefaults.addObserver(self, forKeyPath: BUserFontSizeDefaultsKey, options: .new, context: nil)
            userDefaults.addObserver(self, forKeyPath: BShowTaskCheckboxes, options: .new, context: nil)

            window.contentView?.wantsLayer = true // round corners, animated titlebar
            hideTitlebar()

            PreviewTitlebarAccessoryViewController.addPreviewTitlebarAccessoryIfNeeded(window)

            // Appearance KVO fires on the main thread with the window change.
            windowEffectiveAppearanceObserver = window.observe(\.effectiveAppearance) { [weak self] _, _ in
                MainActor.assumeIsolated {
                    if let `self` = self, let currentStyleSheet = self.styleSheet {
                        self.styleSheet = BirchEditor.createStyleSheet(currentStyleSheet.source)
                    }
                }
            }
        }
    }

    // nonisolated(unsafe) so the nonisolated deinit can invalidate it.
    nonisolated(unsafe) var windowEffectiveAppearanceObserver: NSKeyValueObservation?

    // Nonisolated NSObject override; UserDefaults KVO fires on the thread
    // that set the value — always main here (preferences UI).
    override func observeValue(forKeyPath keyPath: String?, of object: Any?, change: [NSKeyValueChangeKey: Any]?, context: UnsafeMutableRawPointer?) {
        if keyPath == BUserFontSizeDefaultsKey || keyPath == BShowTaskCheckboxes {
            assumeMainActor {
                if let currentStyleSheet = styleSheet {
                    styleSheet = BirchEditor.createStyleSheet(currentStyleSheet.source)
                }
            }
        } else {
            super.observeValue(forKeyPath: keyPath, of: object, change: change, context: context)
        }
    }

    override func synchronizeWindowTitleWithDocumentName() {
        super.synchronizeWindowTitleWithDocumentName()

        if let window = (window as? OutlineEditorWindow) {
            let selectedItemTitle = outlineEditor?.outlineSidebar?.selectedItem?.title ?? ""
            if window.isTabbedWindowWithSingleDocument {
                window.tab.title = selectedItemTitle
            } else {
                window.tab.title = "\(window.title) • \(selectedItemTitle)"
            }
        }
    }

    override func windowTitle(forDocumentDisplayName displayName: String) -> String {
        return displayName
    }

    func hideTitlebar() {
        // simulatedTitleBar.hidden = true
        // window?.standardWindowButton(.DocumentVersionsButton)?.layer?.opacity = 0.5
        // window?.standardWindowButton(.DocumentVersionsButton)?.hidden = true
        // window?.titlebarAppearsTransparent = true
        // window?.titleVisibility = .Hidden
    }

    func showTitlebar() {
        // simulatedTitleBar.hidden = false
        // window?.standardWindowButton(.DocumentVersionsButton)?.layer?.opacity = 1
        // window?.titlebarAppearsTransparent = false
        // window?.titleVisibility = .Visible
    }

    @IBAction func newWindow(_ sender: Any?) {
        if let document = document as? OutlineDocument {
            let windowController = document.makeWindowController()
            document.addWindowController(windowController)
            windowController.window?.makeKeyAndOrderFront(sender)
        }
    }

    @IBAction func showCollectionViewEditor(_: Any?) {
        if let outlineEditor = outlineEditor {
            let popover = NSPopover()
            let storyboard = NSStoryboard(name: "OutlineEditorCollectionView", bundle: Bundle(for: OutlineSidebarViewController.self))
            let viewController = storyboard.instantiateController(withIdentifier: "Outline Editor Collection View Controller") as? OutlineEditorCollectionViewController

            viewController?.outlineEditor = outlineEditor

            popover.contentSize = NSMakeSize(400, 800)
            popover.behavior = .applicationDefined
            popover.contentViewController = viewController

            popover.show(relativeTo: contentViewController!.view.bounds, of: contentViewController!.view, preferredEdge: .maxY)
        }
    }

    // MARK: - Find

    // Here rather than in the split view controller, which isn't in the
    // responder chain while the find panel has focus.
    var findPanelController: FindPanelController? {
        (contentViewController as? OutlineEditorSplitViewController)?.findPanelController
    }

    @IBAction func showFindPanel(_: Any?) {
        findPanelController?.show()
    }

    @IBAction func findNext(_: Any?) {
        findPanelController?.findNext()
    }

    @IBAction func findPrevious(_: Any?) {
        findPanelController?.findPrevious()
    }

    @IBAction func useSelectionForFind(_: Any?) {
        findPanelController?.useSelectionForFind()
    }

    @IBAction func newTab(_: Any?) {
        if let document = document as? OutlineDocument {
            let windowController = document.makeWindowController()
            document.addWindowController(windowController)
            if let newWindow = windowController.window {
                window?.addTabbedWindow(newWindow, ordered: .above)
                newWindow.makeKeyAndOrderFront(nil)
            }
        }
    }

    deinit {
        // deinit is nonisolated, but window controllers deallocate on the
        // main thread with their window.
        MainActor.assumeIsolated {
            pathMonitor?.stopMonitoring()
            pathMonitor = nil
            styleSheetUpdateDebouncer?.cancel()
            styleSheetUpdateDebouncer = nil
            sidebarSelectionDisposable?.dispose()
        }
        windowEffectiveAppearanceObserver?.invalidate()
        userDefaults.removeObserver(self, forKeyPath: BUserFontSizeDefaultsKey)
        userDefaults.removeObserver(self, forKeyPath: BShowTaskCheckboxes)
    }
}

extension OutlineEditorWindowController: NSWindowDelegate {
    /// The search field completes @tags like the editor does.
    func windowWillReturnFieldEditor(_: NSWindow, to client: Any?) -> Any? {
        guard client is SearchBarSearchField else {
            return nil
        }
        if searchFieldEditor == nil {
            let editor = TagCompletionTextView(frame: .zero)
            editor.isFieldEditor = true
            editor.wordRangeLeadExtensionCharacters = CharacterSet(charactersIn: "@")
            searchFieldEditor = editor
        }
        return searchFieldEditor
    }
}
