//
//  OutlineEditorViewController.swift
//  TaskPaperiOS
//

import BirchEditorCore
import BirchOutline
import JavaScriptCore
import UIKit

/// One TextKit 1 UITextView over the shared outline editor core, editing a
/// fixed document.
@MainActor
final class OutlineEditorViewController: UIViewController {
    private var outlineEditor: OutlineEditor!
    private var layoutManager: OutlineEditorLayoutManager!
    private var textContainer: OutlineEditorTextContainer!
    private var textView: OutlineTextView!

    override func viewDidLoad() {
        super.viewDidLoad()
        title = "TaskPaper"

        let environment = ProcessInfo.processInfo.environment
        let outline = BirchEditor.createTaskPaperOutline(environment["TASKPAPER_DOCUMENT"] ?? Self.sampleText)
        let styleSheet = StyleSheet(source: Bundle.main.url(forResource: "Default", withExtension: "less"), scriptContext: BirchOutline.sharedContext)
        outlineEditor = BirchEditor.createOutlineEditor(outline, styleSheet: styleSheet) as? OutlineEditor

        // The text system the macOS editor uses, minus its typesetter.
        let textStorage = outlineEditor.textStorage
        layoutManager = OutlineEditorLayoutManager(outlineEditor: outlineEditor)
        textContainer = OutlineEditorTextContainer(size: CGSize(width: view.bounds.width, height: .greatestFiniteMagnitude))
        textContainer.widthTracksTextView = true
        layoutManager.addTextContainer(textContainer)
        textStorage.addLayoutManager(layoutManager)

        textView = OutlineTextView(frame: view.bounds, textContainer: textContainer)
        textView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        textView.alwaysBounceVertical = true
        textView.keyboardDismissMode = .interactive
        textView.textContainerInset = UIEdgeInsets(top: 12, left: 0, bottom: 12, right: 0)
        textView.delegate = self
        textView.accessibilityIdentifier = "outlineTextView"
        textView.pasteHandler = { [weak self] in self?.pasteFromGeneralPasteboard() }
        textView.inputAccessoryView = makeToolbar()
        view.addSubview(textView)

        let handleTap = UITapGestureRecognizer(target: self, action: #selector(handleTapped(_:)))
        handleTap.delegate = self
        textView.addGestureRecognizer(handleTap)

        outlineEditor.host = self
        applyComputedStyle(styleSheet)

        if environment["TASKPAPER_UI_TESTS"] != nil {
            exposeSerializationForUITests()
        }
    }

    /// UI tests read state the text view doesn't show, the outline's
    /// structure and where each bullet is, from near-invisible labels.
    private func exposeSerializationForUITests() {
        let outline = outlineEditor.outline
        addUITestLabel("outlineSerialization") {
            outline.serialize(nil)
        }
        addUITestLabel("itemHandles") { [weak self] in
            self?.handleCenters() ?? ""
        }
    }

    private func addUITestLabel(_ identifier: String, value: @escaping @MainActor () -> String) {
        let label = UITestLabel(frame: CGRect(x: 0, y: 0, width: 1, height: 1))
        label.alpha = 0.02
        label.accessibilityIdentifier = identifier
        label.value = value
        view.addSubview(label)
    }

    /// "body<TAB>x<TAB>y" per displayed item, relative to the text view's frame.
    private func handleCenters() -> String {
        let textStorage = outlineEditor.textStorage
        var lines: [String] = []
        (textStorage.string as NSString).enumerateSubstrings(in: NSRange(location: 0, length: textStorage.length), options: [.byParagraphs, .substringNotRequired]) { _, range, _, _ in
            guard let storageItem = textStorage.storageItemAtIndex(range.location) else {
                return
            }
            let handle = storageItem.itemGeometry(self.layoutManager).handleRect
            // Relative to the text view's frame, so less its scroll offset.
            let x = handle.midX + self.textView.textContainerInset.left - self.textView.bounds.minX
            let y = handle.midY + self.textView.textContainerInset.top - self.textView.bounds.minY
            lines.append("\(storageItem.item.body)\t\(x)\t\(y)")
        }
        return lines.joined(separator: "\n")
    }

    private func applyComputedStyle(_ styleSheet: StyleSheet) {
        // Sets the editor's computed style.
        outlineEditor.styleSheet = styleSheet
        guard let computedStyle = outlineEditor.computedStyle else {
            return
        }
        layoutManager.outlineEditorComputedStyle = computedStyle
        // Line fragments widen to hold their trailing invisible.
        textContainer.roomForTrailingInvisibles = layoutManager.newlineInvisibleAdvance
        textContainer.itemIndentPerLevel = CGFloat(outlineEditor.computedItemIndent)
        outlineEditor.textStorage.outlineEditorComputedStyle = computedStyle
        textView.backgroundColor = computedStyle.attributedStringValues[.backgroundColor] as? UIColor ?? .systemBackground
        view.backgroundColor = textView.backgroundColor
        textView.tintColor = computedStyle.allValues[.caretColor] as? UIColor
        textView.typingAttributes = computedStyle.attributedStringValues
        textView.linkTextAttributes = [:]
    }

    // MARK: - Commands

    private func perform(_ command: String, options: Any? = nil) {
        outlineEditor.performCommand(command, options: options)
    }

    private func makeToolbar() -> UIToolbar {
        func item(_ title: String, _ symbol: String, _ command: String) -> UIBarButtonItem {
            let item = UIBarButtonItem(image: UIImage(systemName: symbol), primaryAction: UIAction { [weak self] _ in
                self?.perform(command)
            })
            item.accessibilityLabel = title
            return item
        }
        let toolbar = UIToolbar(frame: CGRect(x: 0, y: 0, width: 320, height: 44))
        toolbar.items = [
            item("Outdent", "decrease.indent", "outline-editor:move-branches-left"),
            item("Indent", "increase.indent", "outline-editor:move-branches-right"),
            item("Move Up", "arrow.up", "outline-editor:move-branches-up"),
            item("Move Down", "arrow.down", "outline-editor:move-branches-down"),
            .flexibleSpace(),
            item("Undo", "arrow.uturn.backward", "outline-editor:undo"),
            item("Redo", "arrow.uturn.forward", "outline-editor:redo"),
        ]
        return toolbar
    }

    override var keyCommands: [UIKeyCommand]? {
        let commands: [(String, UIKeyModifierFlags, Selector)] = [
            ("\t", .shift, #selector(outdent)),
            ("z", .command, #selector(undoCommand)),
            ("z", [.command, .shift], #selector(redoCommand)),
        ]
        return commands.map { input, modifiers, action in
            let command = UIKeyCommand(input: input, modifierFlags: modifiers, action: action)
            command.wantsPriorityOverSystemBehavior = true
            return command
        }
    }

    @objc private func outdent() {
        perform("outline-editor:insert-backtab")
    }

    @objc private func undoCommand() {
        perform("outline-editor:undo")
    }

    @objc private func redoCommand() {
        perform("outline-editor:redo")
    }

    // MARK: - Paste

    /// Pastes through the outline, as the macOS editor does, instead of
    /// letting UIKit write raw text (with any line endings) into the storage.
    private func pasteFromGeneralPasteboard() {
        guard let string = UIPasteboard.general.string, !string.isEmpty else {
            return
        }
        if let items = outlineEditor.deserializeItems(string, options: ["type": "public.utf8-plain-text"]) {
            outlineEditor.replaceRangeWithItems(textView.selectedRange, items: items)
        }
    }

    // MARK: - Handles

    /// The item whose handle contains a point in text view coordinates.
    private func itemHandle(at point: CGPoint) -> ItemType? {
        let containerPoint = CGPoint(x: point.x - textView.textContainerInset.left, y: point.y - textView.textContainerInset.top)
        let characterIndex = layoutManager.characterIndex(for: containerPoint, in: textContainer, fractionOfDistanceBetweenInsertionPoints: nil)
        let textStorage = outlineEditor.textStorage
        guard
            characterIndex < textStorage.length,
            let storageItem = textStorage.storageItemAtIndex(characterIndex),
            storageItem.itemComputedStyle?.allValues[.handleSize] != nil
        else {
            return nil
        }
        // Handles are small; give fingers some slack.
        let handleRect = storageItem.itemGeometry(layoutManager).handleRect.insetBy(dx: -8, dy: -4)
        return handleRect.contains(containerPoint) ? storageItem.item : nil
    }

    @objc private func handleTapped(_ recognizer: UITapGestureRecognizer) {
        if let item = itemHandle(at: recognizer.location(in: textView)) {
            perform("outline-editor:fold", options: ["item": item, "allowFoldAncestor": false])
        }
    }

    static let sampleText = """
    Welcome:
    \t- Tap a bullet to fold or unfold its item. @tip
    \t- Return adds an item, and Tab or the toolbar indents it.
    \t\tThis note sits under the task above, and it is long enough to wrap onto more than one line on a phone.
    \t- A finished task @done(2026-10-12)
    Groceries:
    \t- Apples
    \t- Coffee @priority(1)
    \t- Bread
    \t\t- Sourdough
    \t\t- Rye
    Notes:
    \tPlain lines are notes. Lines ending in a colon are projects.
    """
}

extension OutlineEditorViewController: UIGestureRecognizerDelegate {
    func gestureRecognizerShouldBegin(_ gestureRecognizer: UIGestureRecognizer) -> Bool {
        itemHandle(at: gestureRecognizer.location(in: textView)) != nil
    }
}

extension OutlineEditorViewController: UITextViewDelegate {
    // Lines run a little wider than the view to hold their trailing
    // invisible, so UIKit would scroll sideways; the macOS editor turns
    // horizontal scrolling off.
    func scrollViewDidScroll(_ scrollView: UIScrollView) {
        let left = -scrollView.adjustedContentInset.left
        if scrollView.contentOffset.x != left {
            scrollView.contentOffset.x = left
        }
    }

    func textViewDidChangeSelection(_ textView: UITextView) {
        let range = textView.selectedRange
        // Like the macOS editor, keep the caret off the end of the storage,
        // which always ends in a newline.
        let length = outlineEditor.textStorage.length
        if range.length == 0, range.location > 0, range.location == length {
            textView.selectedRange = NSRange(location: length - 1, length: 0)
            return
        }
        outlineEditor.moveSelectionToRange(range.location, anchorLocation: range.location + range.length)
    }

    func textView(_: UITextView, shouldChangeTextIn _: NSRange, replacementText text: String) -> Bool {
        switch text {
        case "\n":
            perform("outline-editor:newline")
            return false
        case "\t":
            perform("outline-editor:insert-tab")
            return false
        default:
            return true
        }
    }
}

extension OutlineEditorViewController: OutlineEditorHost {
    var visibleRect: CGRect {
        textView.bounds
    }

    var scrollPoint: CGPoint {
        get {
            textView.contentOffset
        }
        set {
            textView.setContentOffset(CGPoint(x: -textView.adjustedContentInset.left, y: newValue.y), animated: false)
        }
    }

    var selectedRange: NSRange {
        get {
            textView.selectedRange
        }
        set {
            textView.selectedRange = newValue
        }
    }

    func selectWord() {
        select(.word)
    }

    func selectSentence() {
        select(.sentence)
    }

    private func select(_ granularity: UITextGranularity) {
        guard
            let position = textView.selectedTextRange?.start,
            let range = textView.tokenizer.rangeEnclosingPosition(position, with: granularity, inDirection: .storage(.forward))
        else {
            return
        }
        textView.selectedTextRange = range
    }

    // The macOS editor keeps a stack of expanded selections; not yet here.
    func expandSelection() {}

    func contractSelection() {}

    func rectForRange(_ range: NSRange) -> CGRect {
        let glyphRange = layoutManager.glyphRange(forCharacterRange: range, actualCharacterRange: nil)
        let rect = layoutManager.boundingRect(forGlyphRange: glyphRange, in: textContainer)
        return rect.offsetBy(dx: textView.textContainerInset.left, dy: textView.textContainerInset.top)
    }

    func characterIndexForPoint(_ point: CGPoint) -> Int {
        let containerPoint = CGPoint(x: point.x - textView.textContainerInset.left, y: point.y - textView.textContainerInset.top)
        return layoutManager.characterIndex(for: containerPoint, in: textContainer, fractionOfDistanceBetweenInsertionPoints: nil)
    }

    func scrollRangeToVisible(_ range: NSRange) {
        textView.scrollRangeToVisible(range.location == NSNotFound ? textView.selectedRange : range)
    }

    func centerScanRect(_ rect: CGRect) -> CGRect {
        let scale = traitCollection.displayScale
        func align(_ value: CGFloat) -> CGFloat {
            (value * scale).rounded() / scale
        }
        let minX = align(rect.minX), minY = align(rect.minY)
        return CGRect(x: minX, y: minY, width: align(rect.maxX) - minX, height: align(rect.maxY) - minY)
    }

    func invalidateRestorableEditorState() {}

    func focus() {
        textView.becomeFirstResponder()
    }

    func importReminders(callback: JSValue) {
        _ = callback.call(withArguments: [false])
    }

    func importReminderCopies(callback: JSValue) {
        _ = callback.call(withArguments: [false])
    }

    func exportToReminders(callback: JSValue) {
        _ = callback.call(withArguments: [false])
    }

    func exportCopyToReminders(callback: JSValue) {
        _ = callback.call(withArguments: [false])
    }

    func getItemAttributesFromUser(_: String, callback: JSValue) {
        _ = callback.call(withArguments: [])
    }

    func getDateFromUser(_: String, dateStringTemplate _: String?, callback: JSValue) {
        _ = callback.call(withArguments: [])
    }
}

/// Computes its accessibility label when a UI test reads it.
@MainActor
private final class UITestLabel: UILabel {
    var value: (@MainActor () -> String)?

    override var accessibilityLabel: String? {
        get { value?() }
        set {}
    }
}

/// Undo is the outline's own (the toolbar and ⌘Z), not UITextView's, which
/// would replay edits the outline already undid.
@MainActor
final class OutlineTextView: UITextView {
    var pasteHandler: (() -> Void)?

    override var undoManager: UndoManager? {
        nil
    }

    override func paste(_ sender: Any?) {
        if let pasteHandler {
            pasteHandler()
        } else {
            super.paste(sender)
        }
    }
}
