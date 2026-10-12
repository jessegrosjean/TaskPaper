//
//  FindModel.swift
//  BirchEditor
//

import BirchEditorCore
import AppKit
import BirchOutline
import JavaScriptCore
import Observation

// Find and replace over every item in the editor's focused branch, folded or
// not. Locations and ranges index the JS find string (one line per item).
@MainActor
@Observable
final class FindModel {
    var findText = "" {
        didSet {
            if findText != oldValue {
                queryDidChange()
            }
        }
    }

    var replaceText = ""

    var options: FindQuery.Options = [] {
        didSet {
            if options != oldValue {
                queryDidChange()
            }
        }
    }

    private(set) var query = FindQuery()

    // Nil when there's nothing to count.
    private(set) var matchCount: Int?

    // Typing searches and edits recount only while the panel shows.
    var isPanelVisible = false {
        didSet {
            searchAnchor = nil
            updateMatchCount()
        }
    }

    var isReady: Bool {
        !query.isEmpty && query.regularExpression != nil
    }

    @ObservationIgnored weak var outlineEditor: OutlineEditor? {
        didSet {
            subscriptions.forEach { $0.dispose() }
            subscriptions = []
            if let outlineEditor {
                let invalidate: () -> Void = { [weak self] in self?.invalidateString() }
                subscriptions = [
                    outlineEditor.outline.onWillChange(invalidate),
                    outlineEditor.outline.onWillReload(invalidate),
                    outlineEditor.onDidChangeHoistedItem(invalidate),
                    outlineEditor.onDidChangeFocusedItem(invalidate),
                ]
            }
            invalidateString()
        }
    }

    @ObservationIgnored private let findPasteboard: NSPasteboard
    @ObservationIgnored private var subscriptions: [DisposableType] = []
    @ObservationIgnored private var cachedString: NSString?
    @ObservationIgnored private var searchAnchor: NSRange?
    @ObservationIgnored private var isLoadingQuery = false
    @ObservationIgnored private lazy var recountDebouncer = Debouncer(delay: 0.2) { [weak self] in
        self?.updateMatchCount()
    }

    init(findPasteboard: NSPasteboard = NSPasteboard(name: .find)) {
        self.findPasteboard = findPasteboard
    }

    // MARK: - Query

    func loadFindPasteboard() {
        setQuery(FindQuery(pasteboard: findPasteboard))
    }

    // Returns false when the editor selection is empty.
    @discardableResult
    func useSelectionForFind() -> Bool {
        guard let outlineEditor else {
            return false
        }
        let range = outlineEditor.selectedRange
        guard range.length > 0 else {
            return false
        }
        let text = (outlineEditor.textStorage.string as NSString).substring(with: range)
        setQuery(FindQuery(pattern: text, options: options))
        query.write(to: findPasteboard)
        return true
    }

    private func setQuery(_ newQuery: FindQuery) {
        isLoadingQuery = true
        findText = newQuery.pattern
        options = newQuery.options
        isLoadingQuery = false
        query = newQuery
        updateMatchCount()
    }

    private func queryDidChange() {
        guard !isLoadingQuery else {
            return
        }
        query = FindQuery(pattern: findText, options: options)
        query.write(to: findPasteboard)
        updateMatchCount()
        searchAsYouType()
    }

    // Selects the first match from where typing started, or goes back there
    // when nothing matches.
    private func searchAsYouType() {
        guard isPanelVisible, outlineEditor != nil else {
            return
        }
        let anchor = searchAnchor ?? selectedFindRange()
        searchAnchor = anchor
        if let regex = readyRegularExpression, let string = ensureString(),
           let match = firstMatch(regex, in: string, from: anchor.location) ?? firstMatch(regex, in: string, from: 0)
        {
            select(match.range)
        } else {
            select(anchor)
        }
    }

    // MARK: - Find

    @discardableResult
    func findNext() -> Bool {
        searchAnchor = nil
        guard let regex = readyRegularExpression, let string = ensureString() else {
            return false
        }
        let from = NSMaxRange(selectedFindRange())
        guard let match = firstMatch(regex, in: string, from: from) ?? firstMatch(regex, in: string, from: 0) else {
            return false
        }
        select(match.range)
        return true
    }

    @discardableResult
    func findPrevious() -> Bool {
        searchAnchor = nil
        guard let regex = readyRegularExpression, let string = ensureString() else {
            return false
        }
        let before = selectedFindRange().location
        guard let match = lastMatch(regex, in: string, before: before) ?? lastMatch(regex, in: string, before: string.length + 1) else {
            return false
        }
        select(match.range)
        return true
    }

    // MARK: - Replace

    // Replaces the selection when it's a match, then finds the next match.
    @discardableResult
    func replace() -> Bool {
        searchAnchor = nil
        guard let regex = readyRegularExpression, let string = ensureString(), let outlineEditor else {
            return false
        }
        let selection = selectedFindRange()
        if selection.length > 0,
           let match = regex.firstMatch(
               in: string as String,
               options: [.anchored, .withTransparentBounds, .withoutAnchoringBounds],
               range: NSRange(location: selection.location, length: string.length - selection.location)
           ),
           match.range == selection
        {
            let replacement = FindQuery.applyGroups(of: match, in: string, to: replaceText)
            outlineEditor.replaceFindRange(match.range, with: replacement)
            select(NSRange(location: match.range.location + (replacement as NSString).length, length: 0))
        }
        return findNext()
    }

    // Replaces every match as one undo step. Folded items stay folded.
    @discardableResult
    func replaceAll() -> Int {
        searchAnchor = nil
        guard let regex = readyRegularExpression, let string = ensureString(), let outlineEditor else {
            return 0
        }
        let matches = regex.matches(in: string as String, range: NSRange(location: 0, length: string.length)).filter { $0.range.length > 0 }
        guard !matches.isEmpty else {
            return 0
        }
        let replaceText = replaceText
        // Last match first, so earlier find locations stay valid without
        // rebuilding the find string.
        outlineEditor.outline.groupUndo {
            for match in matches.reversed() {
                let replacement = FindQuery.applyGroups(of: match, in: string, to: replaceText)
                outlineEditor.replaceFindRange(match.range, with: replacement)
            }
        }
        return matches.count
    }

    // MARK: - Find String

    private var readyRegularExpression: NSRegularExpression? {
        isReady ? query.regularExpression : nil
    }

    private func invalidateString() {
        cachedString = nil
        if isPanelVisible {
            recountDebouncer.call()
        }
    }

    // Also rebuilds the JS index that location mapping uses.
    private func ensureString() -> NSString? {
        if let cachedString {
            return cachedString
        }
        guard let outlineEditor else {
            return nil
        }
        let string = outlineEditor.findString() as NSString
        cachedString = string
        return string
    }

    private func updateMatchCount() {
        guard isPanelVisible, let regex = readyRegularExpression, let string = ensureString() else {
            matchCount = nil
            return
        }
        matchCount = regex.numberOfMatches(in: string as String, range: NSRange(location: 0, length: string.length))
    }

    private func selectedFindRange() -> NSRange {
        guard let outlineEditor, ensureString() != nil else {
            return NSRange(location: 0, length: 0)
        }
        let range = outlineEditor.selectedRange
        let start = outlineEditor.findLocation(forDisplayedLocation: range.location)
        let end = range.length == 0 ? start : outlineEditor.findLocation(forDisplayedLocation: NSMaxRange(range))
        return NSRange(location: start, length: max(end - start, 0))
    }

    private func select(_ range: NSRange) {
        guard let outlineEditor, ensureString() != nil else {
            return
        }
        outlineEditor.selectFindRange(range)
    }

    private func firstMatch(_ regex: NSRegularExpression, in string: NSString, from location: Int) -> NSTextCheckingResult? {
        guard location <= string.length else {
            return nil
        }
        var result: NSTextCheckingResult?
        regex.enumerateMatches(in: string as String, range: NSRange(location: location, length: string.length - location)) { match, _, stop in
            if let match, match.range.length > 0 {
                result = match
                stop.pointee = true
            }
        }
        return result
    }

    private func lastMatch(_ regex: NSRegularExpression, in string: NSString, before location: Int) -> NSTextCheckingResult? {
        var result: NSTextCheckingResult?
        regex.enumerateMatches(in: string as String, range: NSRange(location: 0, length: string.length)) { match, _, stop in
            guard let match else {
                return
            }
            if match.range.location >= location {
                stop.pointee = true
            } else if match.range.length > 0 {
                result = match
            }
        }
        return result
    }
}

// JS find API (outline-editor.ts, Section: Find).
extension OutlineEditor {
    func findString() -> String {
        jsOutlineEditor.invokeMethod("getFindString", withArguments: []).toString() ?? ""
    }

    func findLocation(forDisplayedLocation location: Int) -> Int {
        Int(jsOutlineEditor.invokeMethod("getFindLocationForDisplayedLocation", withArguments: [location]).toInt32())
    }

    func selectFindRange(_ range: NSRange) {
        jsOutlineEditor.invokeMethod("selectFindRange", withArguments: [range.location, range.length])
    }

    func replaceFindRange(_ range: NSRange, with string: String) {
        jsOutlineEditor.invokeMethod("replaceFindRange", withArguments: [range.location, range.length, string])
    }
}
