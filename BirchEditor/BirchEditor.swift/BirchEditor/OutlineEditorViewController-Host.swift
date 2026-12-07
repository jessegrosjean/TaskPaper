//
//  OutlineEditorViewController-Host.swift
//  BirchEditor
//

import BirchEditorCore
import BirchOutline
import Cocoa
import EventKit
import JavaScriptCore

extension OutlineEditorViewController: OutlineEditorHost {
    var visibleRect: CGRect {
        return outlineEditorView?.enclosingScrollView?.documentVisibleRect ?? CGRect(x: 0, y: 0, width: 0, height: 0)
    }

    var scrollPoint: CGPoint {
        get {
            return visibleRect.origin
        }
        set(point) {
            outlineEditorView?.enclosingScrollView?.contentView.scroll(to: point)
        }
    }

    var selectedRange: NSRange {
        get {
            return outlineEditorView?.selectedRange ?? NSRange(location: 0, length: 0)
        }
        set(range) {
            outlineEditorView?.setSelectedRange(range)
        }
    }

    func selectWord() {
        outlineEditorView?.selectWord(nil)
    }

    func selectSentence() {
        outlineEditorView?.selectSentence()
    }

    func expandSelection() {
        expandSelection(nil)
    }

    func contractSelection() {
        contractSelection(nil)
    }

    func rectForRange(_ range: NSRange) -> CGRect {
        return outlineEditorView?.rectForRange(range) ?? CGRect(x: 0, y: 0, width: 0, height: 0)
    }

    func characterIndexForPoint(_ point: CGPoint) -> Int {
        return outlineEditorView?.characterIndexForLocalPoint(point, partialFraction: nil) ?? 0
    }

    func scrollRangeToVisible(_ range: NSRange) {
        guard let textView = outlineEditorView else {
            return
        }
        if range.location == NSNotFound {
            textView.scrollRangeToVisible(textView.selectedRange)
        } else {
            textView.scrollRangeToVisible(range)
        }
    }

    func centerScanRect(_ rect: CGRect) -> CGRect {
        return outlineEditorView?.centerScanRect(rect) ?? rect
    }

    func invalidateRestorableEditorState() {
        parent?.invalidateRestorableState()
    }

    func focus() {
        if let textView = outlineEditorView {
            textView.window?.makeFirstResponder(textView)
        }
    }

    func importReminders(callback: JSValue) {
        guard let outlineEditor = outlineEditor else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }

        if !userDefaults.bool(forKey: BRemindersSuppressImportRemindersAlert) {
            let alert = NSAlert()
            alert.showsSuppressionButton = true
            alert.messageText = NSLocalizedString("Imported reminders will be removed from Reminders.app", tableName: "Reminders", comment: "message text")
            alert.runModal()
            if alert.suppressionButton?.state == .on {
                userDefaults.set(true, forKey: BRemindersSuppressImportRemindersAlert)
            }
        }

        let placeholder = NSLocalizedString("Import Reminders", tableName: "Reminders", comment: "placeholder text")

        Task {
            guard let reminders = await chooseReminders(outlineEditor, placeholder: placeholder) else {
                _ = callback.selfOrNil()?.call(withArguments: [false])
                return
            }

            insertItems(for: reminders, in: outlineEditor)

            do {
                let nonLossyImports = reminders.filter { !$0.isLossyOnImport }
                if reminders.count != nonLossyImports.count {
                    let alert = NSAlert()
                    alert.messageText = NSLocalizedString("Some reminders were not fully imported", tableName: "Reminders", comment: "message text")
                    alert.informativeText = NSLocalizedString("Reminders with location based alarms (or recurrence rules) cannot be fully imported. Would you like “Keep” or “Remove” these reminders in Reminders.app?", tableName: "Reminders", comment: "informative text")
                    alert.addButton(withTitle: NSLocalizedString("Keep", tableName: "Reminders", comment: "button"))
                    alert.addButton(withTitle: NSLocalizedString("Remove", tableName: "Reminders", comment: "button"))
                    let response = alert.runModal()
                    if response == NSApplication.ModalResponse.alertFirstButtonReturn {
                        try RemindersStore.remove(nonLossyImports)
                    } else {
                        try RemindersStore.remove(reminders)
                    }
                } else {
                    try RemindersStore.remove(reminders)
                }
            } catch {
                NSApp.presentError(error)
            }

            _ = callback.selfOrNil()?.call(withArguments: [true])
        }
    }

    func importReminderCopies(callback: JSValue) {
        guard let outlineEditor = outlineEditor else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }

        let placeholder = NSLocalizedString("Import Reminder Copies", tableName: "Reminders", comment: "placeholder text")

        Task {
            guard let reminders = await chooseReminders(outlineEditor, placeholder: placeholder) else {
                _ = callback.selfOrNil()?.call(withArguments: [false])
                return
            }
            insertItems(for: reminders, in: outlineEditor)
            _ = callback.selfOrNil()?.call(withArguments: [true])
        }
    }

    func exportToReminders(callback: JSValue) {
        exportToReminders(placeholder: NSLocalizedString("Export to Reminders", tableName: "Reminders", comment: "placeholder text"), removeExportedItems: true, callback: callback)
    }

    func exportCopyToReminders(callback: JSValue) {
        exportToReminders(placeholder: NSLocalizedString("Export Copy to Reminders", tableName: "Reminders", comment: "placeholder text"), removeExportedItems: false, callback: callback)
    }

    /// Picks reminders with the user's import settings; nil when the palette
    /// is dismissed, nothing is picked, or access fails (the error is shown).
    private func chooseReminders(_ outlineEditor: OutlineEditorType, placeholder: String) async -> [EKReminder]? {
        do {
            let reminders = try await RemindersStore.chooseReminders(
                outlineEditor,
                placeholder: placeholder,
                useDefaultList: userDefaults.bool(forKey: BRemindersAlwaysUseDefaultList),
                allowCompletedReminders: userDefaults.bool(forKey: BRemindersAllowsImportOfCompletedItems)
            )
            return reminders?.isEmpty == false ? reminders : nil
        } catch {
            NSApp.presentError(error)
            return nil
        }
    }

    private func insertItems(for reminders: [EKReminder], in outlineEditor: OutlineEditorType) {
        let outline = outlineEditor.outline
        let items = reminders.map { RemindersStore.createItem($0, outline: outline) }
        let nextSibling = outlineEditor.displayedSelectedItems.first
        let parent = nextSibling?.parent ?? outlineEditor.hoistedItem
        parent.insertChildren(items, beforeSibling: nextSibling ?? parent.firstChild)
        outlineEditor.moveSelectionToItems(items.first!, headOffset: 0, anchorItem: items.last, anchorOffset: -1)
    }

    private func exportToReminders(placeholder: String, removeExportedItems: Bool, callback: JSValue) {
        guard let outlineEditor = outlineEditor else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }

        let useDefaultList = userDefaults.bool(forKey: BRemindersAlwaysUseDefaultList)

        Task {
            let calendar: EKCalendar?
            do {
                calendar = try await RemindersStore.chooseCalendar(outlineEditor, placeholder: placeholder, useDefaultList: useDefaultList)
            } catch {
                NSApp.presentError(error)
                _ = callback.selfOrNil()?.call(withArguments: [false])
                return
            }

            guard let calendar else {
                _ = callback.selfOrNil()?.call(withArguments: [false])
                return
            }

            let outline = outlineEditor.outline
            let items = JSValue.getCommonAncestors(outlineEditor.displayedSelectedItems)
            let reminders = items.map { RemindersStore.createReminder($0, outline: outline, reminderCalendar: calendar) }

            do {
                try RemindersStore.save(reminders)
            } catch {
                NSApp.presentError(error)
                _ = callback.selfOrNil()?.call(withArguments: [true])
                return
            }

            if removeExportedItems {
                outline.groupUndo {
                    outline.groupChanges {
                        for each in items {
                            each.removeFromParent()
                        }
                    }
                }
            }

            _ = callback.selfOrNil()?.call(withArguments: [true])
        }
    }

    func getItemAttributesFromUser(_ placeholder: String, callback: JSValue) {
        guard
            let outlineEditor = outlineEditor,
            let sidebar = outlineEditor.outlineSidebar else {
            _ = callback.selfOrNil()?.call(withArguments: [])
            return
        }

        let choices = [sidebar.tagsGroup.cloneBranch()]
        let items = flattenChoicePaletteItemBranches(choices).filter { item in
            item.type != "tag-value"
        }

        Task {
            guard let (string, choices) = await ChoicePaletteWindowController.choose(view.window, placeholder: placeholder, allowsEmptySelection: true, allowsMultipleSelection: true, items: items) else {
                _ = callback.selfOrNil()?.call(withArguments: [])
                return
            }

            let tags = choices.map { (choicePaletteItem) -> String in
                if let tagName = choicePaletteItem.representedObject as? String {
                    let name = tagName[tagName.index(after: tagName.startIndex)...]
                    return "data-\(name)"
                } else {
                    return ""
                }
            }
            if tags.isEmpty {
                var tagName = string
                if tagName.hasPrefix("@") {
                    tagName = String(tagName[tagName.index(after: tagName.startIndex)...])
                }
                _ = callback.selfOrNil()?.call(withArguments: [["data-\(tagName)"]])
            } else {
                _ = callback.selfOrNil()?.call(withArguments: [tags])
            }
        }
    }

    func getDateFromUser(_ placeholder: String, dateStringTemplate: String?, callback: JSValue) {
        Task {
            if let date = await DatePickerWindowController.pickDate(view.window, placeholder: placeholder, dateStringTemplate: dateStringTemplate) {
                _ = callback.selfOrNil()?.call(withArguments: [date])
            } else {
                _ = callback.selfOrNil()?.call(withArguments: [])
            }
        }
    }
}
