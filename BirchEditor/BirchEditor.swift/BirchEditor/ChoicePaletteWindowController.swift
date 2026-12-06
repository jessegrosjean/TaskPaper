//
//  ChoicePaletteWindowController.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/11/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchEditorCore
import Cocoa

let choicePaletteBundle = Bundle(for: ChoicePaletteWindowController.self)
@MainActor let choicePaletteStoryboard = NSStoryboard(name: "ChoicePalette", bundle: choicePaletteBundle)

class ChoicePaletteWindowController: NSWindowController {
    var isClosingWindowAfterPerformingCommand = 0

    /// Shows the palette and returns the typed text and chosen items, or nil
    /// when the palette is dismissed.
    internal static func choose(_ window: NSWindow?, placeholder: String, allowsEmptySelection: Bool = false, allowsMultipleSelection: Bool = false, items: [ChoicePaletteItemType], willDisplayTableCellViewHandler: ((ChoicePaletteItemType, NSTableCellView) -> Void)? = nil) async -> (string: String, items: [ChoicePaletteItemType])? {
        let choice: MainActorBox<(string: String, items: [ChoicePaletteItemType])>? = await withCheckedContinuation { continuation in
            show(window, placeholder: placeholder, allowsEmptySelection: allowsEmptySelection, allowsMultipleSelection: allowsMultipleSelection, items: items, willDisplayTableCellViewHandler: willDisplayTableCellViewHandler) { string, items in
                if let string, let items {
                    continuation.resume(returning: MainActorBox((string, items)))
                } else {
                    continuation.resume(returning: nil)
                }
            }
        }
        return choice?.value
    }

    private static func show(_ window: NSWindow?, placeholder: String, allowsEmptySelection: Bool, allowsMultipleSelection: Bool, items: [ChoicePaletteItemType], willDisplayTableCellViewHandler: ((ChoicePaletteItemType, NSTableCellView) -> Void)?, completionHandler: @escaping (String?, [ChoicePaletteItemType]?) -> Void) {
        let choicePaletteWindowController = choicePaletteStoryboard.instantiateInitialController() as! ChoicePaletteWindowController

        choicePaletteWindowController.loadWindow()
        
        let hostWindowLevel = window?.level ?? .normal
        if let palletWindow = choicePaletteWindowController.window, palletWindow.level < hostWindowLevel {
            palletWindow.level = hostWindowLevel + 1
        }

        if let viewController = choicePaletteWindowController.choicePaletteViewController {
            viewController.willDisplayTableCellViewHandler = willDisplayTableCellViewHandler
            viewController.placeholderString = placeholder
            viewController.setChoicePaletteItems(items)
            viewController.allowsEmptySelection = allowsEmptySelection
            viewController.allowsMutlipleSelection = allowsMultipleSelection
            choicePaletteWindowController.window?.layoutIfNeeded()
            viewController.completionHandler = { text, choicePaletteItem in
                completionHandler(text, choicePaletteItem)
                choicePaletteWindowController.isClosingWindowAfterPerformingCommand += 1
                choicePaletteWindowController.window?.close()
                choicePaletteWindowController.isClosingWindowAfterPerformingCommand -= 1
            }
        }

        choicePaletteWindowController.window?.centerOnWindow(window)
        choicePaletteWindowController.showWindow(nil)
    }

    var choicePaletteViewController: ChoicePaletteViewController? {
        return contentViewController as? ChoicePaletteViewController
    }

    override func windowDidLoad() {
        super.windowDidLoad()
        NotificationCenter.default.addObserver(self, selector: #selector(windowDidResignKey(_:)), name: NSWindow.didResignKeyNotification, object: window)
    }

    @objc func windowDidResignKey(_: Notification) {
        if isClosingWindowAfterPerformingCommand == 0 {
            choicePaletteViewController?.performChoicePaletteItem(nil, items: nil)
        }
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
    }
}

/// Carries a non-Sendable value between main-actor contexts, such as through a
/// continuation resumed on the main actor.
@MainActor
final class MainActorBox<Value> {
    let value: Value

    init(_ value: Value) {
        self.value = value
    }
}
