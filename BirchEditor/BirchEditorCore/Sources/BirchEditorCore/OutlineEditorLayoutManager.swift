//
//  OutlineEditorLayoutManager.swift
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
import BirchEditorObjC
import CoreText
import Foundation

// Drawing and layout for NSTextView happen on the main thread; this layout
// manager's state is main-actor state. NSLayoutManager is nonisolated in the
// SDK, so the drawing overrides stay nonisolated and assert isolation at
// runtime.
private let lineSeparatorUnichar: unichar = 0x2028

@MainActor
public class OutlineEditorLayoutManager: NSLayoutManager {
    let outlineEditor: OutlineEditorType

    var spaceInvisible: CTLine!
    var tabInvisible: CTLine!
    var newlineInvisible: CTLine!
    var lineSeparatorInvisible: CTLine!
    var newlineInvisibleSpacing: CGFloat = 1.5
    public var newlineInvisibleAdvance: CGFloat = 0
    var lineSeparatorInvisibleAdvance: CGFloat = 0

    public var outlineEditorComputedStyle: ComputedStyle? {
        didSet {
            if let computedStyle = outlineEditorComputedStyle {
                guidesColor = computedStyle.allValues[.guideLineColor] as? PlatformColor
                guidesWidth = computedStyle.allValues[.guideLineWidth] as? CGFloat ?? 1
                invisiblesColor = computedStyle.allValues[.invisiblesColor] as? PlatformColor ?? PlatformColor.blue
                invisiblesFont = computedStyle.attributedStringValues[.font] as? PlatformFont ?? PlatformFont.defaultSystemFont
            }
        }
    }

    public required init?(coder _: NSCoder) {
        fatalError("init(coder:) has not been implemented")
    }

    public init(outlineEditor: OutlineEditorType) {
        self.outlineEditor = outlineEditor
        super.init()
        #if os(macOS)
        typesetter = OutlineEditorTypesetter()
        backgroundLayoutEnabled = false
        #endif
        delegate = self
        allowsNonContiguousLayout = true
        NotificationCenter.default.addObserver(self, selector: #selector(attachmentPreviewsNeedDisplay), name: AttachmentThumbnails.didChangeNotification, object: nil)
        // Attachments edited in another app may have changed.
        #if os(macOS)
        NotificationCenter.default.addObserver(self, selector: #selector(attachmentPreviewsNeedDisplay), name: NSApplication.didBecomeActiveNotification, object: nil)
        #else
        NotificationCenter.default.addObserver(self, selector: #selector(attachmentPreviewsNeedDisplay), name: UIApplication.didBecomeActiveNotification, object: nil)
        #endif
    }

    @objc private func attachmentPreviewsNeedDisplay(_: Notification) {
        invalidateDisplay(forGlyphRange: NSRange(location: 0, length: numberOfGlyphs))
    }

    public var drawGapsAndGuides: Bool = true {
        didSet {
            invalidateDisplay(forGlyphRange: NSRange(location: 0, length: numberOfGlyphs))
        }
    }

    var guidesColor: PlatformColor? {
        didSet {
            invalidateDisplay(forGlyphRange: NSRange(location: 0, length: numberOfGlyphs))
        }
    }

    var guidesWidth: CGFloat = 1 {
        didSet {
            invalidateDisplay(forGlyphRange: NSRange(location: 0, length: numberOfGlyphs))
        }
    }

    var drawInvisibles: Bool = true {
        didSet {
            invalidateDisplay(forGlyphRange: NSRange(location: 0, length: numberOfGlyphs))
        }
    }

    var invisiblesColor: PlatformColor = PlatformColor.blue {
        didSet {
            invalidateDisplay(forGlyphRange: NSRange(location: 0, length: numberOfGlyphs))
        }
    }

    var invisiblesFont: PlatformFont = PlatformFont.defaultUserFont {
        didSet {
            let invisiblesAttributes: [NSAttributedString.Key: Any] = [
                .foregroundColor: invisiblesColor,
                .font: invisiblesFont,
            ]

            spaceInvisible = CTLineCreateWithAttributedString(NSAttributedString(string: "·", attributes: invisiblesAttributes))
            tabInvisible = CTLineCreateWithAttributedString(NSAttributedString(string: "→", attributes: invisiblesAttributes))
            newlineInvisible = CTLineCreateWithAttributedString(NSAttributedString(string: "¶", attributes: invisiblesAttributes))
            lineSeparatorInvisible = CTLineCreateWithAttributedString(NSAttributedString(string: "↵", attributes: invisiblesAttributes))

            newlineInvisibleAdvance = CGFloat(CTLineGetTypographicBounds(newlineInvisible, nil, nil, nil)) + newlineInvisibleSpacing
            lineSeparatorInvisibleAdvance = CGFloat(CTLineGetTypographicBounds(lineSeparatorInvisible, nil, nil, nil)) + newlineInvisibleSpacing
        }
    }

    // Width of the trailing invisible drawn at the end of the line paragraph
    // whose contents end at contentsEnd.
    func trailingInvisibleAdvance(atContentsEnd contentsEnd: Int) -> CGFloat {
        if let textStorage, contentsEnd < textStorage.length, textStorage.character(at: UInt(contentsEnd)) == lineSeparatorUnichar {
            return lineSeparatorInvisibleAdvance
        }
        return newlineInvisibleAdvance
    }

    // Task dashes shown as checkboxes, and the spaces after them, become
    // control glyphs that the typesetter lays out as blanks (see TaskCheckbox).
    public override func setGlyphs(_ glyphs: UnsafePointer<CGGlyph>, properties props: UnsafePointer<NSLayoutManager.GlyphProperty>, characterIndexes charIndexes: UnsafePointer<Int>, font aFont: PlatformFont, forGlyphRange glyphRange: NSRange) {
        var checkboxCharacters = IndexSet()
        if let textStorage, glyphRange.length > 0 {
            let first = charIndexes[0]
            let last = charIndexes[glyphRange.length - 1]
            let characterRange = NSIntersectionRange(NSRange(location: first, length: last - first + 1), NSRange(location: 0, length: textStorage.length))
            for key in [NSAttributedString.Key.taskCheckbox, .taskCheckboxSpace] {
                textStorage.enumerateAttribute(key, in: characterRange) { value, range, _ in
                    if value != nil {
                        checkboxCharacters.insert(integersIn: range.location ..< NSMaxRange(range))
                    }
                }
            }
        }
        guard !checkboxCharacters.isEmpty else {
            super.setGlyphs(glyphs, properties: props, characterIndexes: charIndexes, font: aFont, forGlyphRange: glyphRange)
            return
        }
        var properties = Array(UnsafeBufferPointer(start: props, count: glyphRange.length))
        for i in 0 ..< glyphRange.length where checkboxCharacters.contains(charIndexes[i]) {
            properties[i] = .controlCharacter
        }
        properties.withUnsafeBufferPointer { buffer in
            super.setGlyphs(glyphs, properties: buffer.baseAddress!, characterIndexes: charIndexes, font: aFont, forGlyphRange: glyphRange)
        }
    }

    public override func drawGlyphs(forGlyphRange glyphsToShow: NSRange, at origin: CGPoint) {
        // Safe: assumeIsolated traps unless already on the main thread.
        nonisolated(unsafe) let this = self
        MainActor.assumeIsolated {
            this.drawGlyphsAssumingMainActor(forGlyphRange: glyphsToShow, at: origin)
        }
        super.drawGlyphs(forGlyphRange: glyphsToShow, at: origin)
    }

    private func drawGlyphsAssumingMainActor(forGlyphRange glyphsToShow: NSRange, at origin: CGPoint) {
        if drawInvisibles {
            if let textStorage = textStorage as? OutlineEditorTextStorage, let host = outlineEditor.host, let textContainer = textContainers.first {
                let selectedRange = host.selectedRange
                let selectedGlyphRange = glyphRange(forCharacterRange: selectedRange, actualCharacterRange: nil)
                let drawInvisiblesGlyphRange = NSIntersectionRange(glyphsToShow, selectedGlyphRange)

                let spaceUnichar = UInt16(UnicodeScalar(" ").value)
                let tabUnichar = UInt16(UnicodeScalar("\t").value)
                let newlineUnichar = UInt16(UnicodeScalar("\n").value)
                
                if drawInvisiblesGlyphRange.location != NSNotFound, drawInvisiblesGlyphRange.length > 0 {
                    let context = currentCGContext()!
                    let charRange = characterRange(forGlyphRange: drawInvisiblesGlyphRange, actualGlyphRange: nil)
                    let startIndex = charRange.location
                    let endIndex = startIndex.advanced(by: charRange.length - 1)

                    context.saveGState()
                    context.scaleBy(x: 1.0, y: -1.0)
                    context.setTextDrawingMode(.fill)

                    var intCharIndex = charRange.location

                    for charIndex in startIndex ... endIndex {
                        let char = textStorage.character(at: UInt(charIndex))
                        var replacementLine: CTLine?
                        var centerInvisible = false
                        var xSpacing: CGFloat = 0

                        if char == spaceUnichar { // space
                            replacementLine = spaceInvisible
                        } else if char == tabUnichar {
                            replacementLine = tabInvisible
                            centerInvisible = true
                        } else if char == lineSeparatorUnichar {
                            xSpacing = newlineInvisibleSpacing
                            replacementLine = lineSeparatorInvisible
                        } else if char == newlineUnichar {
                            xSpacing = newlineInvisibleSpacing
                            replacementLine = newlineInvisible
                        }

                        if let replacementLine = replacementLine {
                            let glyphIndex = glyphIndexForCharacter(at: intCharIndex)
                            let glyphRange = NSMakeRange(glyphIndex, 1)

                            // boundingRect(forGlyphRange:in:) won't work here. Works for all char except trailing newline.
                            enumerateEnclosingRects(forGlyphRange: glyphRange, withinSelectedGlyphRange: glyphRange, in: textContainer, using: { rect, stop in
                                var replacedRect = rect.rectByTranslating(origin)
                                var accent: CGFloat = 0, descent: CGFloat = 0
                                let advance = CGFloat(CTLineGetTypographicBounds(replacementLine, &accent, &descent, nil))
                                let height = accent + descent

                                replacedRect.origin.y = -replacedRect.maxY

                                var replacementRect = replacedRect
                                replacementRect.size.width = advance
                                replacementRect.size.height = height
                                if centerInvisible {
                                    replacementRect.origin.x += (replacedRect.size.width - replacementRect.size.width) / 2.0
                                }

                                replacementRect.origin.y += (replacedRect.size.height - replacementRect.size.height) / 2.0

                                context.textPosition = CGPoint(x: replacementRect.origin.x + xSpacing, y: replacementRect.origin.y + descent)

                                stop.pointee = true
                            })
                            CTLineDraw(replacementLine, context)
                        }
                        intCharIndex += 1
                    }
                    context.restoreGState()
                }
            }
        }
    }

    public override func drawBackground(forGlyphRange glyphsToShow: NSRange, at origin: CGPoint) {
        super.drawBackground(forGlyphRange: glyphsToShow, at: origin)
        nonisolated(unsafe) let this = self
        MainActor.assumeIsolated {
            this.drawBackgroundAssumingMainActor(forGlyphRange: glyphsToShow, at: origin)
        }
    }

    private func drawBackgroundAssumingMainActor(forGlyphRange glyphsToShow: NSRange, at origin: CGPoint) {
        guard
            let outlineEditorTextStorage = textStorage as? OutlineEditorTextStorage,
            let outlineEditor = outlineEditorTextStorage.outlineEditor,
            let host = outlineEditor.host
        else {
            return
        }

        let effectedRange = outlineEditorTextStorage.paragraphRange(for: characterRange(forGlyphRange: glyphsToShow, actualGlyphRange: nil))

        if let guidesColor = guidesColor, drawGapsAndGuides {
            let guidesPath = PlatformBezierPath()

            for each in outlineEditor.guideRangesForVisibleRange(effectedRange) {
                if let ancestor = outlineEditorTextStorage.storageItemAtIndex(each.location), let itemStyle = ancestor.itemComputedStyle {
                    if let handleSize = itemStyle.allValues[.handleSize] as? CGFloat {
                        let handleColor = itemStyle.allValues[.handleColor]
                        let handleBorderColor = itemStyle.allValues[.handleBorderColor]

                        if handleColor != nil || handleBorderColor != nil {
                            if let lastVisibleDescendent = outlineEditorTextStorage.storageItemAtIndex(each.location + each.length - 1) {
                                let itemGeometry = ancestor.itemGeometry(self)
                                let topHandleRect = itemGeometry.handleRect

                                let x = topHandleRect.midX + -0.5 + origin.x
                                let y = topHandleRect.midY + (handleSize / 2.0) + origin.y
                                let height = (lastVisibleDescendent.itemGeometry(self).itemRect.maxY + origin.y) - y
                                var guideLineRect = CGRect(x: x, y: y, width: 1, height: height)

                                guideLineRect = host.centerScanRect(guideLineRect)
                                guidesPath.move(to: CGPoint(x: guideLineRect.origin.x + 0.5, y: guideLineRect.origin.y))
                                guidesPath.line(to: CGPoint(x: guideLineRect.origin.x + 0.5, y: guideLineRect.origin.y + guideLineRect.size.height))
                            }
                        }
                    }
                }
            }

            guidesColor.set()
            guidesPath.lineWidth = guidesWidth
            guidesPath.stroke()

            if outlineEditor.selectedRange.length > 0 {
                let space = CGFloat(1.5)
                let radius = guidesWidth * 2
                let pattern: [CGFloat] = [radius * 0, radius * (space + 1)]
                let selectedGapsPath = PlatformBezierPath()
                selectedGapsPath.setLineDash(pattern, count: 2, phase: 0)
                selectedGapsPath.lineCapStyle = .round

                (outlineEditor.computedStyle?.attributedStringValues[.backgroundColor] as? PlatformColor)?.set()

                let gaps = outlineEditor.gapLocationsForVisibleRange(effectedRange)
                for i in stride(from: 0, to: gaps.count - 1, by: 2) {
                    if let gapAfterItem = outlineEditorTextStorage.storageItemAtIndex(gaps[i]) {
                        let gapSelected = CGFloat(gaps[i + 1]) != 0
                        let geometry = gapAfterItem.itemGeometry(self)
                        let rect = geometry.itemRect.rectByTranslating(origin)
                        let minXmaxY = rect.minXmaxY
                        let start = minXmaxY
                        let end = CGPoint(x: rect.maxX, y: rect.maxY)

                        if gapSelected {
                            selectedGapsPath.move(to: start)
                            selectedGapsPath.line(to: end)
                        }
                    }
                }

                invisiblesColor.set()
                selectedGapsPath.lineWidth = radius
                selectedGapsPath.stroke()
            }
        }

        outlineEditorTextStorage.enumerateParagraphRanges(in: effectedRange) { enclosingRange, _ in
            if let storageItem = outlineEditorTextStorage.storageItemAtIndex(enclosingRange.location) {
                storageItem.renderIntoLayoutManager(self, atItemRange: enclosingRange, atPoint: origin)
            }
        }

        drawAttachmentPreviews(in: effectedRange, at: origin)
    }
}

// Line geometry customizations. Lines are split at line separators as well as
// newlines, matching the typesetter's paragraphs.
extension OutlineEditorLayoutManager: @preconcurrency NSLayoutManagerDelegate {
    // Task dashes shown as checkboxes, and the spaces after them, lay out as
    // blanks (see TaskCheckbox).
    public func layoutManager(_: NSLayoutManager, shouldUse action: NSLayoutManager.ControlCharacterAction, forControlCharacterAt charIndex: Int) -> NSLayoutManager.ControlCharacterAction {
        if taskCheckboxBlankIsSpace(at: charIndex) != nil {
            return .whitespace
        }
        return action
    }

    public func layoutManager(_: NSLayoutManager, boundingBoxForControlGlyphAt _: Int, for _: NSTextContainer, proposedLineFragment _: CGRect, glyphPosition _: CGPoint, characterIndex charIndex: Int) -> CGRect {
        guard
            let isSpace = taskCheckboxBlankIsSpace(at: charIndex),
            let font = textStorage?.attribute(.font, at: charIndex, effectiveRange: nil) as? PlatformFont
        else {
            return .zero
        }
        return CGRect(x: 0, y: 0, width: TaskCheckbox.width(for: font, isSpace: isSpace), height: 0)
    }

    // Centers the font's x-height in each line (less paragraph spacing), and
    // widens the line to hold its trailing invisible. Room for that is made by
    // OutlineEditorTextContainer.roomForTrailingInvisibles.
    public func layoutManager(_: NSLayoutManager, shouldSetLineFragmentRect lineFragmentRect: UnsafeMutablePointer<CGRect>, lineFragmentUsedRect: UnsafeMutablePointer<CGRect>, baselineOffset: UnsafeMutablePointer<CGFloat>, in _: NSTextContainer, forGlyphRange glyphRange: NSRange) -> Bool {
        guard let textStorage else {
            return false
        }

        let characterIndex = characterIndexForGlyph(at: glyphRange.location)
        var lineStart = 0
        var contentsEnd = 0
        (textStorage.string as NSString).getLineStart(&lineStart, end: nil, contentsEnd: &contentsEnd, for: NSRange(location: characterIndex, length: 0))

        guard let font = textStorage.attribute(.font, at: lineStart, effectiveRange: nil) as? PlatformFont else {
            return false
        }
        let paragraphStyle = textStorage.attribute(.paragraphStyle, at: lineStart, effectiveRange: nil) as? NSParagraphStyle ?? .default

        var unusedHeight = lineFragmentRect.pointee.size.height - lineFragmentUsedRect.pointee.size.height
        var beforeSpacing: CGFloat = 0
        var afterSpacing: CGFloat = 0
        if unusedHeight > 0, glyphRange.location != 0, glyphRange.location == glyphIndexForCharacter(at: lineStart) {
            beforeSpacing = paragraphStyle.paragraphSpacingBefore
            unusedHeight -= beforeSpacing
        }

        if unusedHeight > 0 {
            afterSpacing = paragraphStyle.paragraphSpacing
            // An attachment preview gap belongs to the item's last line only.
            if NSMaxRange(glyphRange) < glyphIndexForCharacter(at: contentsEnd),
               let gap = textStorage.attribute(.attachmentPreviewGap, at: lineStart, effectiveRange: nil) as? CGFloat {
                afterSpacing -= gap
            }
        }

        lineFragmentRect.pointee.size.width += trailingInvisibleAdvance(atContentsEnd: contentsEnd)
        baselineOffset.pointee = ((lineFragmentRect.pointee.size.height + beforeSpacing - afterSpacing) / 2.0) + (font.xHeight / 2.0)
        return true
    }

    // Nil unless the character is a checkbox blank; true for the space after
    // a checkbox.
    private func taskCheckboxBlankIsSpace(at characterIndex: Int) -> Bool? {
        if textStorage?.attribute(.taskCheckbox, at: characterIndex, effectiveRange: nil) != nil {
            return false
        }
        if textStorage?.attribute(.taskCheckboxSpace, at: characterIndex, effectiveRange: nil) != nil {
            return true
        }
        return nil
    }
}
