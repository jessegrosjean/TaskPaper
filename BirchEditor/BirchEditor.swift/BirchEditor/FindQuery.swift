//
//  FindQuery.swift
//  BirchEditor
//

import AppKit

// A find pattern and options compiled to a regular expression.
struct FindQuery: Equatable {
    struct Options: OptionSet {
        static let matchCase = Options(rawValue: 1 << 0)
        static let matchWholeWord = Options(rawValue: 1 << 1)
        static let useRegularExpression = Options(rawValue: 1 << 2)

        let rawValue: UInt
    }

    let pattern: String
    let options: Options
    // Nil when the pattern is an invalid regular expression.
    let regularExpression: NSRegularExpression?

    init(pattern: String = "", options: Options = []) {
        self.pattern = pattern
        self.options = options

        var regexOptions: NSRegularExpression.Options = []
        var regexPattern = pattern

        if !options.contains(.matchCase) {
            regexOptions.insert(.caseInsensitive)
        }

        if options.contains(.useRegularExpression) {
            if options.contains(.matchWholeWord) {
                if !regexPattern.hasPrefix("\\b") {
                    regexPattern.insert(contentsOf: "\\b", at: regexPattern.startIndex)
                }
                if !regexPattern.hasSuffix("\\b") {
                    regexPattern.append("\\b")
                }
            }
        } else {
            if options.contains(.matchWholeWord) {
                regexPattern = "\\b" + NSRegularExpression.escapedPattern(for: regexPattern) + "\\b"
            } else {
                regexOptions.insert(.ignoreMetacharacters)
            }
        }

        regularExpression = try? NSRegularExpression(pattern: regexPattern, options: regexOptions)
    }

    var isEmpty: Bool {
        pattern.isEmpty
    }

    // Replaces $1…$n with the match's capture groups. Groups that didn't
    // participate in the match become empty.
    static func applyGroups(of match: NSTextCheckingResult, in string: NSString, to replacement: String) -> String {
        guard match.numberOfRanges > 1 else {
            return replacement
        }
        var replacement = replacement
        // Highest first so $1 doesn't consume the start of $10.
        for rangeIndex in (1..<match.numberOfRanges).reversed() {
            let range = match.range(at: rangeIndex)
            let group = range.location != NSNotFound ? string.substring(with: range) : ""
            replacement = replacement.replacingOccurrences(of: "$\(rangeIndex)", with: group)
        }
        return replacement
    }
}

extension NSPasteboard.PasteboardType {
    static let findOptions = NSPasteboard.PasteboardType("com.hogbaysoftware.TaskPaper.textFinderOptions")
}

// Queries are shared with other apps through the system find pasteboard.
extension FindQuery {
    init(pasteboard: NSPasteboard) {
        let pattern = pasteboard.string(forType: .string) ?? ""
        let options = Options(rawValue: pasteboard.propertyList(forType: .findOptions) as? UInt ?? 0)
        self.init(pattern: pattern, options: options)
    }

    func write(to pasteboard: NSPasteboard) {
        pasteboard.declareTypes([.string, .findOptions], owner: nil)
        pasteboard.setString(pattern, forType: .string)
        pasteboard.setPropertyList(options.rawValue, forType: .findOptions)
    }
}
