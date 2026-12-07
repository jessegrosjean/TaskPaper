//
//  OutlineEditorType-AppKit.swift
//  BirchEditor
//

import BirchEditorCore
import BirchOutline
import Cocoa

extension OutlineEditorType {
    var outlineEditorViewController: OutlineEditorViewController? {
        return host as? OutlineEditorViewController
    }

    func createPasteboardItem(_ item: ItemType) -> NSPasteboardItem {
        let pasteboardItem = NSPasteboardItem()
        let serializedReferences = serializeItems([item], options: ["type": NSPasteboard.PasteboardType.itemReference.rawValue])
        pasteboardItem.setString(serializedReferences, forType: .itemReference)
        pasteboardItem.setDataProvider(ItemPasteboardProvider(item: item, outlineEditor: self), forTypes: ItemPasteboardUtilities.writablePasteboardTypes)
        (self as? OutlineEditor)?.pasteboardItems.append(pasteboardItem)
        return pasteboardItem
    }
}

@MainActor
protocol OutlineEditorHolderType {
    var outlineEditor: OutlineEditorType? { get set }
}

extension NSViewController {
    func sendToOutlineEditorToSelfAndDescendentHolders(_ outlineEditor: OutlineEditorType?) {
        for each in descendentViewControllersWithSelf {
            if var each = each as? OutlineEditorHolderType {
                each.outlineEditor = outlineEditor
            }
        }
    }

    func sendStyleSheetToSelfAndDescendentHolders(_ styleSheet: StyleSheet?) {
        for each in descendentViewControllersWithSelf {
            if var each = each as? StylesheetHolder {
                each.styleSheet = styleSheet
            }
        }
    }
}

extension OutlineEditorLayoutManager {
    func snapshotForGlyphRangeWithoutGuides(_ glyphRange: NSRange, textContainer: NSTextContainer? = nil) -> (image: NSImage, bounds: NSRect) {
        let savedDrawGuides = drawGapsAndGuides
        drawGapsAndGuides = false
        let result = snapshotForGlyphRange(glyphRange, textContainer: textContainer)
        drawGapsAndGuides = savedDrawGuides
        return result
    }
}

extension OutlineEditorTextStorageItem {
    func itemBodySnapshot(_ layoutManager: OutlineEditorLayoutManager) -> (image: NSImage, bounds: NSRect) {
        return layoutManager.snapshotForGlyphRangeWithoutGuides(layoutManager.glyphRange(forCharacterRange: bodyRange, actualCharacterRange: nil))
    }

    func itemBranchSnapshot(_ layoutManager: OutlineEditorLayoutManager) -> (image: NSImage, bounds: NSRect) {
        return layoutManager.snapshotForGlyphRangeWithoutGuides(layoutManager.glyphRange(forCharacterRange: branchRange, actualCharacterRange: nil))
    }
}
