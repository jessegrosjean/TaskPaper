//
//  OutlineEditorTextContainer.swift
//  TaskPaper
//
//  Created by Jesse Grosjean on 7/3/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

#if os(macOS)
import AppKit
#else
import UIKit
#endif

public class OutlineEditorTextContainer: NSTextContainer {
    override public init(size: CGSize) {
        super.init(size: size)
    }

    required init(coder _: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    #if os(macOS)
    public override func contains(_: CGPoint) -> Bool {
        return true
    }
    #endif

    public override var isSimpleRectangularTextContainer: Bool {
        return true
    }

    public var itemIndentPerLevel: CGFloat = 20 {
        didSet {
            lineFragmentPadding = itemIndentPerLevel / 2.0
        }
    }

    // Lines top-level text up with the window title and search field text.
    static let leadingMargin: CGFloat = 8
    // Extra space between each handle and its text, beyond half an indent,
    // so top-level handles center under the search field's icon.
    static let handleSpacing: CGFloat = 4

    public var itemTextWrapWidth: CGFloat = 10000
    public var roomForTrailingInvisibles: CGFloat = 0
    let minItemTextWrapWidth: CGFloat = 200

    public override func lineFragmentRect(forProposedRect proposedRect: CGRect, at characterIndex: Int, writingDirection baseWritingDirection: NSWritingDirection, remaining remainingRect: UnsafeMutablePointer<CGRect>?) -> CGRect {
        // Safe: assumeIsolated traps unless already on the main thread, where
        // TextKit1 lays out.
        nonisolated(unsafe) let this = self
        let (indentLevel, hangingIndent) = MainActor.assumeIsolated {
            this.itemIndent(at: characterIndex)
        }

        let indent = indentLevel * itemIndentPerLevel + Self.leadingMargin
        var itemRect = proposedRect

        itemRect.origin.x += indent
        itemRect.size.width = size.width - (indent + roomForTrailingInvisibles)

        if itemRect.size.width > itemTextWrapWidth {
            itemRect.size.width = itemTextWrapWidth
        }

        let underflow = minItemTextWrapWidth - itemRect.size.width
        if underflow > 0 {
            itemRect.origin.x -= underflow
            itemRect.size.width = minItemTextWrapWidth
        }

        itemRect.origin.x += hangingIndent
        itemRect.size.width -= hangingIndent

        return super.lineFragmentRect(forProposedRect: itemRect, at: characterIndex, writingDirection: baseWritingDirection, remaining: remainingRect)
    }

    // Indent level of the item at characterIndex, and the hanging indent that
    // lines up a task's wrapped lines with the text after its "- ". Lines are
    // split at line separators as well as newlines, like the typesetter's
    // paragraphs.
    @MainActor
    private func itemIndent(at characterIndex: Int) -> (CGFloat, CGFloat) {
        guard
            let layoutManager,
            let textStorage = layoutManager.textStorage as? OutlineEditorTextStorage,
            characterIndex < textStorage.length,
            let item = textStorage.storageItemAtIndex(characterIndex)
        else {
            return (1, 0)
        }

        var lineStart = 0
        (textStorage.string as NSString).getLineStart(&lineStart, end: nil, contentsEnd: nil, for: NSRange(location: characterIndex, length: 0))
        guard characterIndex != lineStart, item.type == "task" else {
            return (item.indentLevel, 0)
        }

        let lineStartGlyph = layoutManager.glyphIndexForCharacter(at: lineStart)
        let start = layoutManager.location(forGlyphAt: lineStartGlyph)
        let end = layoutManager.location(forGlyphAt: lineStartGlyph + 2)
        return (item.indentLevel, end.x - start.x)
    }
}
