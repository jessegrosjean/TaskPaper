//
//  SearchBarViewController.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/1/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchOutline

extension NSView {
    var enclosingStackView: NSStackView? {
        var each: NSView? = self
        while let superview = each?.superview {
            if let superview = superview as? NSStackView {
                return superview
            }
            each = superview
        }
        return nil
    }
}

class SearchBarViewController: NSViewController, OutlineEditorHolderType, StylesheetHolder {

    @IBOutlet var titleBarConstraint: NSLayoutConstraint!
    @IBOutlet var barHeightConstraint: NSLayoutConstraint!
    @IBOutlet var topDividerLine: NSView!
    @IBOutlet var bottomDividerLine: NSView!
    @IBOutlet var searchField: SearchBarSearchField!
    @IBOutlet var noMatchesLabel: NSTextField!

    var itemPathFilterSubscription: DisposableType?
    var sidebarSubscriptions: [DisposableType] = []
    private lazy var labelCapsule = SearchLabelCapsule { [weak self] in
        guard let self else {
            return
        }
        view.window?.makeFirstResponder(searchField)
    }
    var processingAutocomplete = false
    var searchFieldEditorString = ""
    var searchFieldTextColor = NSColor.black
    var searchFieldSecondaryTextColor = NSColor.gray
    var searchFieldErrorTextColor = NSColor.red
    var searchPlaceholderString: NSAttributedString?
    // nonisolated(unsafe) so the nonisolated deinit can remove the observer.
    nonisolated(unsafe) var isTabbedWindowObserver: NSObjectProtocol?

    deinit {
        // deinit is nonisolated, but view controllers deallocate on the main
        // thread with their window hierarchy.
        MainActor.assumeIsolated {
            itemPathFilterSubscription?.dispose()
            sidebarSubscriptions.forEach { $0.dispose() }
        }
        if let isTabbedWindowObserver = isTabbedWindowObserver {
            NotificationCenter.default.removeObserver(isTabbedWindowObserver)
        }
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        searchField.centersPlaceholder = false
        searchField.drawsBackground = true
        searchField.backgroundColor = .clear
        (searchField.cell as? NSSearchFieldCell)?.searchButtonCell = nil
        (searchField.cell as? NSSearchFieldCell)?.cancelButtonCell = nil
        // Match the Liquid Glass titlebar height, line the icon and text up
        // with the title's document icon and name, and inset the close
        // button as far from the trailing edge as the icon is from the
        // leading edge.
        barHeightConstraint.constant = 32
        if let stackView = searchField.enclosingStackView, let icon = stackView.arrangedSubviews.first {
            stackView.edgeInsets.left = 12
            stackView.edgeInsets.right = 11
            stackView.setCustomSpacing(3, after: icon)
        }
        // Hidden, the divider still anchors the bar below the titlebar.
        topDividerLine.isHidden = true

        searchField.firstResponderDidChange = { [weak self] in
            self?.updateSearchLabel()
        }
        labelCapsule.isHidden = true
        view.addSubview(labelCapsule)
        NSLayoutConstraint.activate([
            labelCapsule.leadingAnchor.constraint(equalTo: searchField.leadingAnchor),
            labelCapsule.trailingAnchor.constraint(lessThanOrEqualTo: searchField.trailingAnchor),
            labelCapsule.centerYAnchor.constraint(equalTo: searchField.centerYAnchor),
        ])
    }
    
    override func viewWillAppear() {
        super.viewWillAppear()
        self.view.needsUpdateConstraints = true
    }

    override func updateViewConstraints() {
        super.updateViewConstraints()
        
        guard accessoryHost == nil, let window = self.view.window as? OutlineEditorWindow else {
            return
        }

        if let isTabbedWindowObserver = isTabbedWindowObserver {
            NotificationCenter.default.removeObserver(isTabbedWindowObserver)
        }
        
        // With queue: nil the block runs synchronously on the posting thread,
        // which is always main for this notification.
        isTabbedWindowObserver = NotificationCenter.default.addObserver(forName: .isTabbedWindowDidChange, object: window, queue: nil) { [weak self] _ in
            MainActor.assumeIsolated {
                self?.view.needsUpdateConstraints = true
            }
        }

        titleBarConstraint?.isActive = false

        if let topAnchor = (window.contentLayoutGuide as? NSLayoutGuide)?.topAnchor {
            if #available(OSX 11.0, *) {
                if window.isTabbedWindow {
                    titleBarConstraint = topDividerLine.topAnchor.constraint(equalTo: topAnchor, constant: -1)
                } else {
                    titleBarConstraint = topDividerLine.topAnchor.constraint(equalTo: topAnchor, constant: 0)
                }
            } else {
                titleBarConstraint = topDividerLine.topAnchor.constraint(equalTo: topAnchor, constant: -1)
            }
            
            titleBarConstraint?.isActive = true
        }
    }

    /// The bar lives in a split view item accessory, so the editor scrolls
    /// under it with the titlebar's glass edge.
    private weak var accessoryHost: NSSplitViewItemAccessoryViewController?

    func moveIntoTopAccessory(of splitViewItem: NSSplitViewItem) {
        let accessory = NSSplitViewItemAccessoryViewController()
        accessory.view = NSView()
        accessory.automaticallyAppliesContentInsets = false
        // AppKit draws the separator below the accessory. Draw the same
        // line above it so the bar reads apart from the title.
        bottomDividerLine.isHidden = true
        let separator = HairlineSeparatorView()
        separator.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(separator)
        let container = view.superview
        view.removeFromSuperview()
        view.translatesAutoresizingMaskIntoConstraints = false
        accessory.view.addSubview(view)
        NSLayoutConstraint.activate([
            view.leadingAnchor.constraint(equalTo: accessory.view.leadingAnchor),
            view.trailingAnchor.constraint(equalTo: accessory.view.trailingAnchor),
            view.topAnchor.constraint(equalTo: accessory.view.topAnchor),
            view.bottomAnchor.constraint(equalTo: accessory.view.bottomAnchor),
            topDividerLine.bottomAnchor.constraint(equalTo: view.topAnchor),
            separator.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            separator.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            separator.topAnchor.constraint(equalTo: view.topAnchor),
            separator.heightAnchor.constraint(equalToConstant: 1),
        ])
        // Let the glass edge show content scrolling behind the bar.
        view.layer?.backgroundColor = nil
        let wasHidden = container?.isHidden ?? true
        container?.isHidden = true
        accessoryHost = accessory
        splitViewItem.addTopAlignedAccessoryViewController(accessory)
        setBarHidden(wasHidden)
    }

    private func setBarHidden(_ hidden: Bool) {
        guard let accessory = accessoryHost else {
            return
        }
        accessory.isHidden = hidden
        let editorController = parent as? OutlineEditorViewController
        editorController?.searchBarVisibilityDidChange(isHidden: hidden)
        if !hidden, let editorView = editorController?.outlineEditorView {
            // The window's recalculated key loop leads into the titlebar.
            searchField.nextKeyView = editorView
        }
    }

    internal var outlineEditor: OutlineEditorType? {
        didSet {
            itemPathFilterSubscription?.dispose()
            itemPathFilterSubscription = outlineEditor?.onDidChangeItemPathFilter { [weak self] in
                self?.updateSearchFieldVisibility()
            }
            sidebarSubscriptions.forEach { $0.dispose() }
            sidebarSubscriptions = []
            if let sidebar = outlineEditor?.outlineSidebar {
                let update: () -> Void = { [weak self] in self?.updateSearchLabel() }
                sidebarSubscriptions = [sidebar.onDidChangeSelection(update), sidebar.onDidChangeItems(update)]
            }
            updateSearchFieldVisibility()
        }
    }

    internal var styleSheet: StyleSheet? {
        didSet {
            if let computedStyle = styleSheet?.computedStyleForElement("searchbar") {
                view.superview!.appearance = computedStyle.allValues[.appearance] as? NSAppearance

                if let textColor = computedStyle.attributedStringValues[.foregroundColor] as? NSColor {
                    searchFieldTextColor = textColor
                }

                if let secondaryTextColor = computedStyle.allValues[.secondaryTextColor] as? NSColor {
                    searchFieldSecondaryTextColor = secondaryTextColor
                }

                if let errorTextColor = computedStyle.allValues[.errorTextColor] as? NSColor {
                    searchFieldErrorTextColor = errorTextColor
                }

                if accessoryHost == nil, let backgroundColor = computedStyle.attributedStringValues[.backgroundColor] as? NSColor {
                    view.wantsLayer = true
                    view.layer?.backgroundColor = backgroundColor.cgColor
                } else {
                    view.layer?.backgroundColor = nil
                }

                searchPlaceholderString = NSAttributedString(string: searchField.placeholderString ?? "Search", attributes: [
                    .font: searchField.font ?? NSFont.systemFont(ofSize: 0),
                    .foregroundColor: computedStyle.allValues[.placeholderColor] as? NSColor ?? NSColor.gray,
                ])

                highlightSearchField()
            }
        }
    }

    func highlightSearchField(_ text: String? = nil, textStorage: NSTextStorage? = nil) {
        let attributedString = textStorage ?? NSMutableAttributedString(string: text ?? searchField.stringValue, attributes: [.font: searchField.font!])
        BirchEditor.syntaxHighlightItemPath(
            attributedString,
            textColor: searchFieldTextColor,
            secondaryTextColor: searchFieldSecondaryTextColor,
            errorTextColor: searchFieldErrorTextColor
        )
        searchField.attributedStringValue = attributedString
        searchField.placeholderAttributedString = searchPlaceholderString
    }

    func updateSearchFieldVisibility() {
        let newFilter = outlineEditor?.itemPathFilter ?? ""

        highlightSearchField(newFilter)

        if newFilter.utf16.count > 0 {
            setBarHidden(false)
            noMatchesLabel.isHidden = outlineEditor?.firstDisplayedItem != nil
        } else {
            noMatchesLabel.isHidden = true
            searchField.stringValue = ""
            searchField.currentEditor()?.string = ""
            if searchField.currentEditor() == nil, userDefaults.bool(forKey: BHideSearchbarWhenEmpty) {
                setBarHidden(true)
            }
        }
        updateSearchLabel()
    }

    // Shows a saved search's title in place of its query while the field
    // isn't being edited (see OutlineSidebar.itemPathFilterLabel).
    func updateSearchLabel() {
        let label = outlineEditor?.outlineSidebar?.itemPathFilterLabel ?? ""
        let showLabel = !label.isEmpty && searchField.currentEditor() == nil
        labelCapsule.title = label
        labelCapsule.font = searchField.font
        labelCapsule.textColor = searchFieldTextColor
        labelCapsule.isHidden = !showLabel
        searchField.alphaValue = showLabel ? 0 : 1
    }

    func updateJSSearch(_ search: String) {
        if let outlineEditor = outlineEditor {
            outlineEditor.editorState = (hoistedItem: outlineEditor.hoistedItem, focusedItem: outlineEditor.focusedItem, itemPathFilter: search)
        }
    }

    @IBAction func beginSearch(_: Any?) {
        setBarHidden(false)
        if let searchField = searchField {
            searchField.window?.makeFirstResponder(searchField)
        }
    }

    @IBAction func closeSearch(_: Any?) {
        view.window?.makeFirstResponder(searchField.nextKeyView)
        updateJSSearch("")
        setBarHidden(true)
    }

    @IBAction func searchFieldAction(_: Any?) {
        updateJSSearch(searchField.stringValue)
    }
}

extension SearchBarViewController: FirstResponderDelegate, NSSearchFieldDelegate {
    func controlDidBecomeFirstResponder(_ sender: NSControl) {
        if let currentEditor = sender.currentEditor() as? NSTextView, let currentEditorStorage = currentEditor.textStorage {
            highlightSearchField(textStorage: currentEditorStorage)
            currentEditor.insertionPointColor = searchFieldTextColor
        }
    }

    func controlDidResignFirstResponder(_ sender: NSControl) {
        if let currentEditor = sender.currentEditor() as? NSTextView, let currentEditorStorage = currentEditor.textStorage {
            highlightSearchField(textStorage: currentEditorStorage)
            currentEditor.insertionPointColor = searchFieldTextColor
        }
    }

    func controlTextDidBeginEditing(_ obj: Notification) {
        guard let fieldEditor = obj.userInfo!["NSFieldEditor"] as? NSTextView, let textStorage = fieldEditor.textStorage else {
            return
        }
        fieldEditor.wordRangeLeadExtensionCharacters = NSCharacterSet(charactersIn: "@") as CharacterSet
        highlightSearchField(textStorage: textStorage)
    }

    func controlTextDidEndEditing(_ obj: Notification) {
        guard let fieldEditor = obj.userInfo!["NSFieldEditor"] as? NSTextView, let textStorage = fieldEditor.textStorage else {
            return
        }
        fieldEditor.wordRangeLeadExtensionCharacters = nil
        searchField.attributedStringValue = textStorage
    }

    func controlTextDidChange(_ obj: Notification) {
        guard let fieldEditor = obj.userInfo!["NSFieldEditor"] as? NSTextView, let textStorage = fieldEditor.textStorage else {
            return
        }

        let newSearchFieldEditorString = textStorage.string

        if userDefaults.bool(forKey: BAutocompleteTagsAsYouType) {
            if !processingAutocomplete, newSearchFieldEditorString.utf16.count > searchFieldEditorString.utf16.count {
                let range = fieldEditor.rangeForUserCompletion
                if range.location != NSNotFound, textStorage.substring(with: range).hasPrefix("@") {
                    processingAutocomplete = true
                    fieldEditor.complete(nil)
                    processingAutocomplete = false
                }
            }
        }

        searchFieldEditorString = newSearchFieldEditorString

        highlightSearchField(nil, textStorage: textStorage)
    }

    func control(_: NSControl, textView: NSTextView, completions words: [String], forPartialWordRange charRange: NSRange, indexOfSelectedItem _: UnsafeMutablePointer<Int>) -> [String] {
        guard let textStorage = textView.textStorage, let outlineEditor = outlineEditor else {
            return words
        }

        let partialWord = textStorage.substring(with: charRange)
        if partialWord.hasPrefix("@") {
            return outlineEditor.outlineSidebar?.getAutocompleteTagsForPartialTag(partialWord) ?? words
        }

        return words
    }

    func control(_ control: NSControl, textView _: NSTextView, doCommandBy commandSelector: Selector) -> Bool {
        if commandSelector == #selector(NSWindow.selectPreviousKeyView(_:)) {
            control.window?.makeFirstResponder(control.previousValidKeyView)
            return true
        }

        if commandSelector == #selector(NSWindow.selectNextKeyView(_:)) {
            control.window?.makeFirstResponder(control.nextValidKeyView)
            return true
        }

        if commandSelector == #selector(NSResponder.cancelOperation(_:)) {
            if control.stringValue.utf16.count == 0 {
                closeSearch(nil)
                return true
            }
        }

        return false
    }
}

/// A saved search's title in a capsule, shown over the search field while it
/// isn't being edited. Clicking it edits the query.
private final class SearchLabelCapsule: NSView {
    private let label = NSTextField(labelWithString: "")
    private let action: () -> Void

    var title: String {
        get { label.stringValue }
        set { label.stringValue = newValue }
    }

    var font: NSFont? {
        get { label.font }
        set { label.font = newValue }
    }

    var textColor: NSColor? {
        get { label.textColor }
        set { label.textColor = newValue }
    }

    init(action: @escaping () -> Void) {
        self.action = action
        super.init(frame: .zero)
        translatesAutoresizingMaskIntoConstraints = false
        label.translatesAutoresizingMaskIntoConstraints = false
        label.lineBreakMode = .byTruncatingTail
        label.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        addSubview(label)
        NSLayoutConstraint.activate([
            label.leadingAnchor.constraint(equalTo: leadingAnchor, constant: 8),
            label.trailingAnchor.constraint(equalTo: trailingAnchor, constant: -8),
            label.topAnchor.constraint(equalTo: topAnchor, constant: 1),
            label.bottomAnchor.constraint(equalTo: bottomAnchor, constant: -1),
        ])
    }

    required init?(coder: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    override func draw(_: NSRect) {
        let rect = bounds.insetBy(dx: 0.5, dy: 0.5)
        let path = NSBezierPath(roundedRect: rect, xRadius: rect.height / 2, yRadius: rect.height / 2)
        NSColor.selectedContentBackgroundColor.withAlphaComponent(0.12).setFill()
        path.fill()
        NSColor.selectedContentBackgroundColor.withAlphaComponent(0.7).setStroke()
        path.lineWidth = 1
        path.stroke()
    }

    override func mouseDown(with _: NSEvent) {
        action()
    }
}

/// One device pixel of separatorColor along the top edge, like AppKit's
/// titlebar separator.
private final class HairlineSeparatorView: NSView {
    override func viewDidChangeBackingProperties() {
        super.viewDidChangeBackingProperties()
        needsDisplay = true
    }

    override func draw(_: NSRect) {
        let hairline = 1 / (window?.backingScaleFactor ?? 2)
        NSColor.separatorColor.setFill()
        NSRect(x: bounds.minX, y: bounds.maxY - hairline, width: bounds.width, height: hairline).fill(using: .sourceOver)
    }
}

/*
 // Helper function inserted by Swift 4.2 migrator.
 fileprivate func convertFromNSAttributedStringKey(_ input: NSAttributedString.Key) -> String {
 	return input.rawValue
 }

 // Helper function inserted by Swift 4.2 migrator.
 fileprivate func convertToOptionalNSAttributedStringKeyDictionary(_ input: [String: Any]?) -> [NSAttributedString.Key: Any]? {
 	guard let input = input else { return nil }
 	return Dictionary(uniqueKeysWithValues: input.map { key, value in (NSAttributedString.Key(rawValue: key), value)})
 }
 */
