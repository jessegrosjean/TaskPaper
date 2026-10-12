//
//  ItemPasteboardProvider.swift
//  Birch
//
//  Created by Jesse Grosjean on 8/23/16.
//
//

import BirchEditorCore
import BirchOutline
import Cocoa

@MainActor
class ItemPasteboardProvider: NSObject, NSPasteboardItemDataProvider {
    let item: ItemType
    weak var outlineEditor: OutlineEditorType?

    init(item: ItemType, outlineEditor: OutlineEditorType) {
        self.item = item
        self.outlineEditor = outlineEditor
    }

    // Nonisolated protocol requirement; pasteboard data promises for this
    // app's items are resolved on the main thread.
    nonisolated func pasteboard(_: NSPasteboard?, item: NSPasteboardItem, provideDataForType type: NSPasteboard.PasteboardType) {
        // Handed off by AppKit on the main thread; never accessed concurrently.
        nonisolated(unsafe) let item = item
        MainActor.assumeIsolated {
            if let outlineEditor, let items = ItemPasteboardUtilities.readItemsSerializedItemReferences(item, editor: outlineEditor) {
                item.setString(outlineEditor.serializeItems(items, options: ["type": type.rawValue]), forType: type)
            }
        }
    }
}
