//
//  TagCompletionTextView.swift
//  BirchEditor
//

import AppKit

/// Completes whole @tags. The completion range takes in a leading
/// `wordRangeLeadExtensionCharacters` character that follows whitespace, and
/// is empty unless the caret ends a word.
@MainActor
class TagCompletionTextView: NSTextView {
    var wordRangeLeadExtensionCharacters: CharacterSet?

    override var rangeForUserCompletion: NSRange {
        var range = super.rangeForUserCompletion
        guard range.location != NSNotFound, let string = textStorage?.mutableString else {
            return range
        }
        let whitespace = CharacterSet.whitespacesAndNewlines
        func character(at index: Int, isIn set: CharacterSet) -> Bool {
            Unicode.Scalar(string.character(at: index)).map(set.contains) ?? false
        }

        if let leadCharacters = wordRangeLeadExtensionCharacters, range.location > 0, character(at: range.location - 1, isIn: leadCharacters) {
            if range.location == 1 || character(at: range.location - 2, isIn: whitespace) {
                range.location -= 1
                range.length += 1
            }
        }

        let end = NSMaxRange(range)
        if end < string.length, !character(at: end, isIn: whitespace) {
            range.length = 0
        }
        return range
    }
}
