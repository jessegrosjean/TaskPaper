//
//  FindPanelController.swift
//  BirchEditor
//

import BirchEditorCore
import SwiftUI

// Hosts the find panel below the editor and returns focus to the editor
// when it closes.
@MainActor
final class FindPanelController: NSSplitViewItemAccessoryViewController {
    let model = FindModel()
    private let focus = FindPanelFocus()
    weak var outlineEditorViewController: OutlineEditorViewController?

    private var outlineEditorView: OutlineEditorView? {
        outlineEditorViewController?.outlineEditorView
    }

    var outlineEditor: OutlineEditorType? {
        didSet {
            model.outlineEditor = outlineEditor as? OutlineEditor
        }
    }

    override func loadView() {
        let hostingView = NSHostingView(rootView: FindPanelView(model: model, focus: focus) { [weak self] action in
            self?.perform(action)
        })
        // Pinned in a plain container, like SearchBarViewController's
        // accessory, so the panel spans the editor's width.
        let container = NSView()
        hostingView.translatesAutoresizingMaskIntoConstraints = false
        container.addSubview(hostingView)
        NSLayoutConstraint.activate([
            hostingView.leadingAnchor.constraint(equalTo: container.leadingAnchor),
            hostingView.trailingAnchor.constraint(equalTo: container.trailingAnchor),
            hostingView.topAnchor.constraint(equalTo: container.topAnchor),
            hostingView.bottomAnchor.constraint(equalTo: container.bottomAnchor),
        ])
        view = container
        // The panel pads itself.
        automaticallyAppliesContentInsets = false
    }

    func show() {
        if isHidden {
            model.loadFindPasteboard()
            isHidden = false
            model.isPanelVisible = true
            outlineEditorViewController?.findPanelVisibilityDidChange(isHidden: false)
        }
        focus.findFieldRequests += 1
    }

    func close() {
        guard !isHidden else {
            return
        }
        isHidden = true
        model.isPanelVisible = false
        outlineEditorViewController?.findPanelVisibilityDidChange(isHidden: true)
        if let outlineEditorView {
            outlineEditorView.window?.makeFirstResponder(outlineEditorView)
        }
    }

    func findNext() {
        if isHidden {
            model.loadFindPasteboard()
        }
        didFind(model.findNext())
    }

    func findPrevious() {
        if isHidden {
            model.loadFindPasteboard()
        }
        didFind(model.findPrevious())
    }

    func useSelectionForFind() {
        if model.useSelectionForFind() {
            show()
        } else {
            NSSound.beep()
        }
    }

    private func perform(_ action: FindPanelAction) {
        switch action {
        case .next:
            didFind(model.findNext())
        case .previous:
            didFind(model.findPrevious())
        case .replace:
            didFind(model.replace())
        case .replaceAll:
            if model.replaceAll() == 0 {
                NSSound.beep()
            }
        case .close:
            close()
        }
    }

    private func didFind(_ found: Bool) {
        guard found else {
            NSSound.beep()
            return
        }
        if let outlineEditorView {
            outlineEditorView.showFindIndicator(for: outlineEditorView.selectedRange())
        }
    }
}
