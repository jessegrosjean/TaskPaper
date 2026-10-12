//
//  OutlineEditorView-QuickLook.swift
//  BirchEditor
//

import BirchEditorCore
import Cocoa
import QuickLookUI

// Quick Look previews of attachments: File ▸ Quick Look Attachments for the
// selected items, a link's context menu, and Force Click on a link.
extension OutlineEditorView {
    var outlineDocument: OutlineDocument? {
        window?.windowController?.document as? OutlineDocument
    }

    /// Attachment files linked from the items that `range` touches.
    func attachmentURLs(inItemsOf range: NSRange) -> [URL] {
        guard let outlineDocument, let textStorage, textStorage.length > 0 else {
            return []
        }
        let itemsRange = (textStorage.string as NSString).paragraphRange(for: NSIntersectionRange(range, NSRange(location: 0, length: textStorage.length)))
        var urls: [URL] = []
        textStorage.enumerateAttribute(.link, in: itemsRange) { value, _, _ in
            if let url = outlineDocument.attachmentURL(forLink: value), !urls.contains(url) {
                urls.append(url)
            }
        }
        return urls
    }

    private func attachmentURL(at localPoint: NSPoint) -> URL? {
        guard let outlineDocument, let textStorage, let itemPick = pickItem(localPoint), !itemPick.handleContainsPoint else {
            return nil
        }
        var range = NSRange()
        let link = textStorage.attribute(.link, at: itemPick.characterIndex, effectiveRange: &range)
        guard characterRangeRect(range, containsPoint: localPoint) else {
            return nil
        }
        return outlineDocument.attachmentURL(forLink: link)
    }

    /// The attachment whose preview thumbnail is at `localPoint`.
    func attachmentPreviewURL(at localPoint: NSPoint) -> URL? {
        guard let layoutManager = layoutManager as? OutlineEditorLayoutManager, let itemPick = pickItem(localPoint) else {
            return nil
        }
        let point = NSPoint(x: localPoint.x - textContainerOrigin.x, y: localPoint.y - textContainerOrigin.y)
        return layoutManager.attachmentPreviewBoxes(in: NSRange(location: itemPick.characterIndex, length: 0)).first { $0.rect.contains(point) }?.url
    }

    func quickLookAttachment(_ url: URL) {
        if let panel = QLPreviewPanel.shared() {
            showQuickLook([url], in: panel)
        }
    }

    var isQuickLookVisible: Bool {
        QLPreviewPanel.sharedPreviewPanelExists() && QLPreviewPanel.shared().isVisible
    }

    func canQuickLook(_ item: NSValidatedUserInterfaceItem) -> Bool {
        isQuickLookVisible || (item as? NSMenuItem)?.representedObject is [URL] || !attachmentURLs(inItemsOf: selectedRange()).isEmpty
    }

    /// Toggles the panel for the selected items' attachments. A menu item
    /// carrying URLs (a link's context menu) shows those instead.
    @IBAction override func quickLookPreviewItems(_ sender: Any?) {
        guard let panel = QLPreviewPanel.shared() else {
            return
        }
        if let urls = (sender as? NSMenuItem)?.representedObject as? [URL] {
            showQuickLook(urls, in: panel)
        } else if panel.isVisible {
            panel.orderOut(nil)
        } else {
            showQuickLook(attachmentURLs(inItemsOf: selectedRange()), in: panel)
        }
    }

    // Force Click (or a three-finger tap) on an attachment link.
    override func quickLook(with event: NSEvent) {
        if let url = attachmentURL(at: convert(event.locationInWindow, from: nil)), let panel = QLPreviewPanel.shared() {
            showQuickLook([url], in: panel)
        } else {
            super.quickLook(with: event)
        }
    }

    private func showQuickLook(_ urls: [URL], in panel: QLPreviewPanel) {
        guard !urls.isEmpty else {
            NSSound.beep()
            return
        }
        quickLookURLs = urls
        // The panel finds its controller through the key window's responder chain.
        window?.makeFirstResponder(self)
        if panel.isVisible, panel.dataSource === self {
            panel.reloadData()
        } else {
            panel.makeKeyAndOrderFront(nil)
        }
    }

    // QLPreviewPanelController methods import as nonisolated, but AppKit only
    // drives the panel from the main thread.

    override func acceptsPreviewPanelControl(_: QLPreviewPanel!) -> Bool {
        MainActor.assumeIsolated {
            !quickLookURLs.isEmpty
        }
    }

    override func beginPreviewPanelControl(_ panel: QLPreviewPanel!) {
        MainActor.assumeIsolated {
            panel.dataSource = self
            panel.reloadData()
        }
    }

    override func endPreviewPanelControl(_ panel: QLPreviewPanel!) {
        MainActor.assumeIsolated {
            panel.dataSource = nil
        }
    }
}

extension OutlineEditorView: @preconcurrency QLPreviewPanelDataSource {
    func numberOfPreviewItems(in _: QLPreviewPanel!) -> Int {
        quickLookURLs.count
    }

    func previewPanel(_: QLPreviewPanel!, previewItemAt index: Int) -> QLPreviewItem! {
        quickLookURLs[index] as NSURL
    }
}
