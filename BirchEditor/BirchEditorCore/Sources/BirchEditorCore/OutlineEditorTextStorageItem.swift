//
//  OutlineEditorTextStorageItemRenderer.swift
//  Birch
//
//  Created by Jesse Grosjean on 6/6/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

#if os(macOS)
import AppKit
#else
import UIKit
#endif

import BirchEditorObjC
import BirchOutline
import JavaScriptCore

extension NSAttributedString.Key {
    static let storageItemIDAttributeName = NSAttributedString.Key("StorageItemID")
}

@MainActor let SharedHandlePath = PlatformBezierPath()

public struct ItemGeometry {
    public let itemRect: CGRect
    public let itemUsedRect: CGRect
    public let handleRect: CGRect
}

@MainActor
public struct OutlineEditorTextStorageItem {
    struct RunStyle {
        let styleKeyPath: String
        let link: String?
        let length: Int
    }

    let id: String
    let type: String
    let indentLevel: CGFloat
    let styleKeyPath: String
    let runStyles: [RunStyle]
    weak var outlineEditor: OutlineEditorType?

    public var item: ItemType {
        return (outlineEditor as? OutlineEditor)!.jsOutlineEditor.forProperty("outline").invokeMethod("getItemForID", withArguments: [id])!
    }

    public var itemComputedStyle: ComputedStyle? {
        return outlineEditor?.styleSheet?.computedStyleForKeyPath(styleKeyPath)
    }

    public var bodyRange: NSRange {
        return (outlineEditor as? OutlineEditor)!.jsOutlineEditor.invokeMethod("getDisplayedBodyCharacterRange", withArguments: [id]).toRange()
    }

    public var branchRange: NSRange {
        return (outlineEditor as? OutlineEditor)!.jsOutlineEditor.invokeMethod("getDisplayedBranchCharacterRange", withArguments: [id]).toRange()
    }

    func renderIntoAttributedString(_ attributedString: NSMutableAttributedString, atItemRange itemRange: NSRange) {
        attributedString.addAttribute(.storageItemIDAttributeName, value: id, range: itemRange)

        if let outlineEditor = outlineEditor, let styleSheet = outlineEditor.styleSheet {
            let itemStringAttributes = styleSheet.computedStyleForKeyPath(styleKeyPath).attributedStringValues
            if itemStringAttributes.count > 0 {
                attributedString.noConversionAddAttributes(itemStringAttributes, range: itemRange)
            }

            var runRange = NSMakeRange(itemRange.location, 0)
            for each in runStyles {
                runRange.length = each.length

                let runStyle = styleSheet.computedStyleForKeyPath(each.styleKeyPath)
                let runStringAttributes = runStyle.attributedStringSpanValues
                if runStringAttributes.count > 0 {
                    attributedString.noConversionAddAttributes(runStringAttributes, range: runRange)
                }

                if let state = runStyle.allValues[.taskCheckbox] as? String, TaskCheckbox.symbolName(state) != nil {
                    attributedString.addAttribute(.taskCheckbox, value: state, range: runRange)
                    let spaceIndex = NSMaxRange(runRange)
                    if spaceIndex < attributedString.length, attributedString.mutableString.character(at: spaceIndex) == 0x20 {
                        attributedString.addAttribute(.taskCheckboxSpace, value: true, range: NSRange(location: spaceIndex, length: 1))
                    }
                }

                if let eachLink = each.link {
                    if eachLink.hasPrefix("button://toggledone") {
                        attributedString.addAttribute(.toggleDoneInternalLink, value: eachLink, range: runRange)
                    } else if eachLink.hasPrefix("filter://") {
                        attributedString.addAttribute(.filterInternalLink, value: eachLink, range: runRange)
                    } else {
                        attributedString.addAttribute(.link, value: eachLink, range: runRange)
                    }
                }

                runRange.location += runRange.length
            }
        }
    }

    func renderIntoLayoutManager(_ layoutManager: NSLayoutManager, atItemRange itemRange: NSRange, atPoint point: CGPoint) {
        if let itemStyle = itemComputedStyle {
            if let handleSize = itemStyle.allValues[.handleSize] as? CGFloat {
                let geometry = itemGeometryFromRange(itemRange, layoutManager: layoutManager)
                var handleBulletRect = CGRect(x: 0, y: 0, width: handleSize, height: handleSize)

                let handleColor = itemStyle.allValues[.handleColor] as? PlatformColor
                let handleBorderColor = itemStyle.allValues[.handleBorderColor] as? PlatformColor
                let handleBorderWidth = itemStyle.allValues[.handleBorderWidth] as? CGFloat ?? 1
                if handleBorderColor != nil {
                    handleBulletRect = handleBulletRect.insetBy(dx: handleBorderWidth / 2.0, dy: handleBorderWidth / 2.0)
                }

                SharedHandlePath.removeAllPoints()
                SharedHandlePath.appendOval(in: handleBulletRect.rectByCenteringInRect(geometry.handleRect.rectByTranslating(point)))

                if let handleColor = handleColor {
                    handleColor.set()
                    SharedHandlePath.fill()
                }

                if let handleBorderColor = handleBorderColor {
                    handleBorderColor.set()
                    SharedHandlePath.lineWidth = handleBorderWidth
                    SharedHandlePath.stroke()
                }
            }
        }
        renderTaskCheckboxes(layoutManager, atItemRange: itemRange, atPoint: point)
    }

    // Draws each checkbox at the start of its dash's blank, aligned to the
    // text's cap height.
    private func renderTaskCheckboxes(_ layoutManager: NSLayoutManager, atItemRange itemRange: NSRange, atPoint point: CGPoint) {
        guard let textStorage = layoutManager.textStorage, let textContainer = layoutManager.textContainers.first else {
            return
        }
        let range = NSIntersectionRange(itemRange, NSRange(location: 0, length: textStorage.length))
        textStorage.enumerateAttribute(.taskCheckbox, in: range) { value, characterRange, _ in
            guard
                let state = value as? String,
                let font = textStorage.attribute(.font, at: characterRange.location, effectiveRange: nil) as? PlatformFont
            else {
                return
            }
            let color = textStorage.attribute(.foregroundColor, at: characterRange.location, effectiveRange: nil) as? PlatformColor ?? .textColor
            guard let image = TaskCheckbox.image(state, font: font, color: color) else {
                return
            }
            let glyphRange = layoutManager.glyphRange(forCharacterRange: characterRange, actualCharacterRange: nil)
            let glyphRect = layoutManager.boundingRect(forGlyphRange: glyphRange, in: textContainer)
            let lineRect = layoutManager.lineFragmentRect(forGlyphAt: glyphRange.location, effectiveRange: nil)
            let baseline = lineRect.minY + layoutManager.location(forGlyphAt: glyphRange.location).y
            let size = image.size
            let rect = CGRect(x: glyphRect.minX, y: baseline - font.capHeight / 2 - size.height / 2, width: size.width, height: size.height)
            #if os(macOS)
            image.draw(in: rect.rectByTranslating(point), from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: true, hints: nil)
            #else
            image.draw(in: rect.rectByTranslating(point))
            #endif
        }
    }

    public func itemGeometry(_ layoutManager: NSLayoutManager) -> ItemGeometry {
        return itemGeometryFromRange(bodyRange, layoutManager: layoutManager)
    }

    func itemGeometryFromRange(_ range: NSRange, layoutManager: NSLayoutManager) -> ItemGeometry {
        let itemIndent = CGFloat(outlineEditor?.computedItemIndent ?? 17)
        let textContainer = layoutManager.textContainers[0]
        let lineFragmentPadding = textContainer.lineFragmentPadding
        let startGlyphIndex = layoutManager.glyphIndexForCharacter(at: range.location)
        let endGlyphIndex = layoutManager.glyphIndexForCharacter(at: max(0, NSMaxRange(range) - 1))
        var lineFragmentGlyphRange = NSMakeRange(0, 0)
        let lineFragmentRect = layoutManager.lineFragmentRect(forGlyphAt: startGlyphIndex, effectiveRange: &lineFragmentGlyphRange)
        let lineFragmentUsedRect = layoutManager.lineFragmentUsedRect(forGlyphAt: startGlyphIndex, effectiveRange: nil)
        var handleRect = CGRect(x: lineFragmentUsedRect.origin.x - itemIndent, y: lineFragmentUsedRect.origin.y, width: itemIndent, height: lineFragmentUsedRect.size.height)

        var itemRect = lineFragmentRect
        var itemUsedRect = lineFragmentUsedRect

        var location = NSMaxRange(lineFragmentGlyphRange)
        while location <= endGlyphIndex {
            itemRect = itemRect.union(layoutManager.lineFragmentRect(forGlyphAt: location, effectiveRange: &lineFragmentGlyphRange))
            itemUsedRect = itemUsedRect.union(layoutManager.lineFragmentUsedRect(forGlyphAt: location, effectiveRange: nil))
            location = NSMaxRange(lineFragmentGlyphRange)
        }

        itemRect.origin.x += lineFragmentPadding
        itemRect.size.width -= (lineFragmentPadding * 2)
        itemUsedRect.origin.x += lineFragmentPadding
        itemUsedRect.size.width -= (lineFragmentPadding * 2)
        handleRect.origin.x += lineFragmentPadding - OutlineEditorTextContainer.handleSpacing

        return ItemGeometry(itemRect: itemRect, itemUsedRect: itemUsedRect, handleRect: handleRect)
    }
}

/// Task dashes shown as checkboxes (Settings > Tasks). The dash keeps its
/// character but lays out as a blank the width of the checkbox, so the caret
/// and clicks line up with the checkbox drawn into it. The space after it
/// lays out as a wider blank, leaving the caret flush on both sides.
@MainActor
public enum TaskCheckbox {
    static func symbolName(_ state: String) -> String? {
        switch state {
        case "unchecked": return "square"
        case "checked": return "checkmark.square"
        default: return nil
        }
    }

    static func image(_ state: String, font: PlatformFont, color: PlatformColor) -> PlatformImage? {
        guard let name = symbolName(state) else {
            return nil
        }
        #if os(macOS)
        let configuration = NSImage.SymbolConfiguration(pointSize: font.pointSize, weight: .regular)
            .applying(NSImage.SymbolConfiguration(paletteColors: [color]))
        return NSImage(systemSymbolName: name, accessibilityDescription: nil)?.withSymbolConfiguration(configuration)
        #else
        let configuration = UIImage.SymbolConfiguration(pointSize: font.pointSize, weight: .regular)
            .applying(UIImage.SymbolConfiguration(paletteColors: [color]))
        return UIImage(systemName: name, withConfiguration: configuration)
        #endif
    }

    private static var widths: [CGFloat: CGFloat] = [:]

    /// Width of the blank for a checkbox dash, or for the space after it.
    static func width(for font: PlatformFont, isSpace: Bool) -> CGFloat {
        let key = isSpace ? -font.pointSize : font.pointSize
        if let width = widths[key] {
            return width
        }
        let width: CGFloat
        if isSpace {
            width = NSAttributedString(string: " ", attributes: [.font: font]).size().width + font.pointSize * 0.15
        } else {
            width = image("unchecked", font: font, color: .textColor)?.size.width ?? font.pointSize
        }
        widths[key] = width
        return width
    }
}
