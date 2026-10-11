//
//  OutlineViewController.swift
//  Birch
//
//  Created by Jesse Grosjean on 5/27/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchOutline
import Cocoa

@MainActor
protocol OutlineEditorViewHandleDelegate {
    func outlineEditor(_ outlineEditor: OutlineEditorView, clickedItemHandle: ItemType) -> Bool
}

open class OutlineEditorViewController: NSViewController, OutlineEditorHolderType, StylesheetHolder {
    @IBOutlet var outlineEditorView: OutlineEditorView! // Can't have a weak outlet because NSTextView can't have weak references.
    @IBOutlet var searchToolbarContainerView: NSView!
    @IBOutlet var handleClickGestureRecognizer: NSClickGestureRecognizer!
    @IBOutlet var handleDragGestureRecognizer: NSPanGestureRecognizer!

    var selectionStack: [NSRange] = []

    deinit {
        // deinit is nonisolated, but view controllers deallocate on the main
        // thread with their window hierarchy.
        assumeMainActor {
            outlineEditorView?.delegate = nil
        }
    }

    override open func viewDidLoad() {
        super.viewDidLoad()
        outlineEditorView.delegate = self
        outlineEditorView.wordRangeLeadExtensionCharacters = CharacterSet(charactersIn: "@")

        if let clipView = outlineEditorView.enclosingScrollView?.contentView {
            let titlebarSeparator = SeparatorAtRest(clipView: clipView, edge: .top)
            let findPanelSeparator = SeparatorAtRest(clipView: clipView, edge: .bottom)
            findPanelSeparator.isSuppressed = true
            for separator in [titlebarSeparator, findPanelSeparator] {
                separator.translatesAutoresizingMaskIntoConstraints = false
                view.addSubview(separator)
                NSLayoutConstraint.activate([
                    separator.leadingAnchor.constraint(equalTo: view.leadingAnchor),
                    separator.trailingAnchor.constraint(equalTo: view.trailingAnchor),
                    separator.heightAnchor.constraint(equalToConstant: 1),
                ])
            }
            titlebarSeparator.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor).isActive = true
            findPanelSeparator.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor).isActive = true
            self.titlebarSeparator = titlebarSeparator
            self.findPanelSeparator = findPanelSeparator
        }
    }

    private var titlebarSeparator: SeparatorAtRest?
    private var findPanelSeparator: SeparatorAtRest?

    func searchBarVisibilityDidChange(isHidden: Bool) {
        titlebarSeparator?.isSuppressed = !isHidden
    }

    func findPanelVisibilityDidChange(isHidden: Bool) {
        findPanelSeparator?.isSuppressed = isHidden
    }

    override open func viewWillAppear() {
        super.viewWillAppear()
    }
    
    open var outlineEditor: OutlineEditorType? {
        didSet {
            if !isViewLoaded {
                loadView()
            }

            // Otherwise memory leak if close when autocomplete is showing
            outlineEditorView.setSelectedRange(NSMakeRange(0, 0))

            // Just for good measure
            outlineEditorView.inputContext?.discardMarkedText()
            if outlineEditorView.window?.firstResponder === outlineEditorView {
                outlineEditorView.window?.makeFirstResponder(nil)
            }

            // Tear down ... Faster OutlineEditorTextStorage.deinit
            outlineEditorView?.layoutManager?.replaceTextStorage(NSTextStorage())
            outlineEditorView?.textContainer?.replaceLayoutManager(NSLayoutManager())

            // Anytime I call replaceTextContainer I get objc_weak_error Seems internal to cocoa text system
            // not sure if it's a real problem or not.
            if let oldSize = outlineEditorView?.textContainer?.containerSize {
                outlineEditorView?.replaceTextContainer(NSTextContainer(size: oldSize))
            } else {
                outlineEditorView?.replaceTextContainer(NSTextContainer(size: NSZeroSize))
            }

            outlineEditor?.outlineEditorViewController = nil
            outlineEditorView.outlineEditor = nil

            if let textStorage = outlineEditor?.textStorage {
                let textContainer = OutlineEditorTextContainer()
                if let oldTextContainer = outlineEditorView.textContainer {
                    textContainer.containerSize = oldTextContainer.containerSize
                    textContainer.widthTracksTextView = true
                    textContainer.heightTracksTextView = false
                }
                outlineEditorView.replaceTextContainer(textContainer) // causes objc_weak_error

                let layoutManager = OutlineEditorLayoutManager(outlineEditor: outlineEditor!)
                outlineEditorView.textContainer?.replaceLayoutManager(layoutManager)
                outlineEditorView.layoutManager?.replaceTextStorage(textStorage)
                outlineEditor?.outlineEditorViewController = self
                outlineEditorView.outlineEditor = outlineEditor

                if let scrollView = outlineEditorView.enclosingScrollView {
                    scrollView.hasHorizontalScroller = false
                    scrollView.horizontalScrollElasticity = .none
                    scrollView.horizontalLineScroll = 0
                    scrollView.horizontalPageScroll = 0
                    scrollView.hasHorizontalRuler = false
                    scrollView.horizontalRulerView = nil
                }
            }
        }
    }

    open var styleSheet: StyleSheet? {
        didSet {
            outlineEditor?.styleSheet = styleSheet
            if let computedStyle = outlineEditor?.computedStyle {
                if let layoutManager = outlineEditorView.layoutManager as? OutlineEditorLayoutManager {
                    layoutManager.outlineEditorComputedStyle = computedStyle
                    if let textContainer = outlineEditorView.textContainer as? OutlineEditorTextContainer {
                        // Because typesetter expands line fragments to contain invisibles ... so need to make sure there is space
                        // for the expansion otherwise the text view will all of the sudden have to scroll.
                        textContainer.roomForTrailingInvisibles = layoutManager.newlineInvisibleAdvance
                    }
                }

                outlineEditorView.backgroundColor = computedStyle.attributedStringValues[.backgroundColor] as? NSColor ?? NSColor.white
                outlineEditorView.insertionPointColor = computedStyle.allValues[.caretColor] as? NSColor ?? NSColor.black
                outlineEditorView.dropTargetIndicatorColor = computedStyle.allValues[.dropIndicatorColor] as? NSColor ?? NSColor.black
                outlineEditorView.defaultParagraphStyle = computedStyle.attributedStringValues[.paragraphStyle] as? NSParagraphStyle ?? NSParagraphStyle.default
                outlineEditorView.itemIndentPerLevel = CGFloat(outlineEditor?.computedItemIndent ?? 17)
                outlineEditorView.uiScale = computedStyle.allValues[.uiScale] as? CGFloat ?? 1
                outlineEditorView.typingAttributes = computedStyle.attributedStringValues

                outlineEditorView.linkTextAttributes = [:]

                outlineEditor?.textStorage.outlineEditorComputedStyle = computedStyle

                outlineEditorView.editorWrapToColumn = computedStyle.allValues[.editorWrapToColumn] as? Int ?? 0
                outlineEditorView.itemWrapToColumn = computedStyle.allValues[.itemWrapToColumn] as? Int ?? 0

                outlineEditorView.topMarginViewportPaddingPercent = (computedStyle.allValues[.topPaddingPercent] as? CGFloat ?? 0) / 100
                outlineEditorView.bottomMarginViewportPaddingPercent = (computedStyle.allValues[.bottomPaddingPercent] as? CGFloat ?? 0) / 100
                outlineEditorView.typewriterScrollingPercent = (computedStyle.allValues[.typewriterScrollPercent] as? CGFloat ?? 0) / 100

                if let selectionColor = computedStyle.allValues[.selectionBackgroundColor] as? NSColor {
                    outlineEditorView.selectedTextAttributes = [
                        .backgroundColor: selectionColor,
                    ]
                }
            }
        }
    }
}

extension OutlineEditorViewController: NSGestureRecognizerDelegate {
    @IBAction func handleClick(_: NSClickGestureRecognizer) {
        // The custom recognizer's location(in:) is always zero.
        if let event = NSApp.currentEvent {
            let location = outlineEditorView.convert(event.locationInWindow, from: nil)
            if let pick = outlineEditorView.pickItem(location) {
                _ = outlineEditor(outlineEditorView, clickedItemHandle: pick.storageItem.item)
            }
        }
    }

    @IBAction func handleDragStart(_: NSPanGestureRecognizer) {
        if let event = NSApp.currentEvent {
            let location = outlineEditorView.convert(event.locationInWindow, from: nil)
            if let pick = outlineEditorView.pickItem(location), pick.handleContainsPoint {
                outlineEditorView.beginItemHandleDrag(event, pick: pick)
            }
        }
    }

    public func gestureRecognizer(_: NSGestureRecognizer, shouldAttemptToRecognizeWith event: NSEvent) -> Bool {
        let location = outlineEditorView.convert(event.locationInWindow, from: nil)
        let pick = outlineEditorView.pickItem(location)
        if let handleContainsPoint = pick?.handleContainsPoint, handleContainsPoint {
            return true
        }
        return false
    }
}

/// Liquid Glass draws the separators under the titlebar and above the find
/// panel only once content scrolls under them (or below a visible search
/// bar), and the find panel's also whenever the window isn't the active main
/// window. Draw the same hairline for the remaining at-rest case.
private final class SeparatorAtRest: NSView {
    enum Edge {
        case top
        case bottom
    }

    private let edge: Edge
    private weak var clipView: NSClipView?
    private var observers: [NSObjectProtocol] = []

    var isSuppressed = false {
        didSet {
            updateVisibility()
        }
    }

    init(clipView: NSClipView, edge: Edge) {
        self.clipView = clipView
        self.edge = edge
        super.init(frame: .zero)
        clipView.postsBoundsChangedNotifications = true
    }

    required init?(coder: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    override func viewDidMoveToWindow() {
        super.viewDidMoveToWindow()
        observers.forEach { NotificationCenter.default.removeObserver($0) }
        observers = []
        guard let window else {
            return
        }
        var triggers: [(Notification.Name, AnyObject)] = [
            (NSWindow.didBecomeMainNotification, window),
            (NSWindow.didResignMainNotification, window),
            (NSApplication.didBecomeActiveNotification, NSApp),
            (NSApplication.didResignActiveNotification, NSApp),
        ]
        if let clipView {
            triggers.append((NSView.boundsDidChangeNotification, clipView))
            if let documentView = clipView.documentView {
                triggers.append((NSView.frameDidChangeNotification, documentView))
            }
        }
        for (name, object) in triggers {
            observers.append(NotificationCenter.default.addObserver(forName: name, object: object, queue: .main) { [weak self] _ in
                MainActor.assumeIsolated {
                    self?.updateVisibility()
                }
            })
        }
        updateVisibility()
    }

    private var isScrolledUnder: Bool {
        guard let clipView else {
            return false
        }
        switch edge {
        case .top:
            return clipView.bounds.minY + clipView.contentInsets.top > 0.5
        case .bottom:
            let contentBottom = clipView.documentView?.frame.maxY ?? 0
            return contentBottom - (clipView.bounds.maxY - clipView.contentInsets.bottom) > 0.5
        }
    }

    private func updateVisibility() {
        isHidden = isSuppressed || isScrolledUnder || !(NSApp.isActive && window?.isMainWindow == true)
    }

    // On the editor side of the edge, where AppKit draws its own.
    override func draw(_: NSRect) {
        let hairline = 1 / (window?.backingScaleFactor ?? 2)
        let y = edge == .top ? bounds.maxY - hairline : bounds.minY
        NSColor.separatorColor.setFill()
        NSRect(x: bounds.minX, y: y, width: bounds.width, height: hairline).fill(using: .sourceOver)
    }
}
