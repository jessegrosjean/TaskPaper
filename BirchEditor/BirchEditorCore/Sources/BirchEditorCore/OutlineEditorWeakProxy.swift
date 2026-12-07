//
//  NativeWeakEditor.swift
//  Birch
//
//  Created by Jesse Grosjean on 5/30/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchOutline
import Foundation
import JavaScriptCore

// JS calls these methods on the thread that evaluates JS — always main in
// this app. @MainActor on the @objc protocol leaves the ObjC metadata
// unchanged for JSExport scraping, and SE-0423 adds runtime isolation
// assertions to the ObjC thunks in debug builds.
@MainActor
@objc protocol NativeOutlineEditor: JSExport {
    var isEditing: Bool { get }
    var visibleRect: CGRect { get }
    var scrollPoint: CGPoint { get set }

    var selectedRange: NSRange { get set }
    func selectWord()
    func selectSentence()
    func expandSelection()
    func contractSelection()

    func getRectForRange(_ range: NSRange) -> CGRect
    func getCharacterIndexForPoint(_ point: CGPoint) -> Int
    func scrollRangeToVisible(_ range: NSRange)

    func invalidateRestorableState()

    func beginEditing()
    func replaceCharactersInRange(_ range: NSRange, withString: String)
    func invalidateRange(_ range: NSRange)
    func endEditing()
    func focus()

    func importReminders(callback: JSValue)
    func importReminderCopies(callback: JSValue)
    func exportToReminders(callback: JSValue)
    func exportCopyToReminders(callback: JSValue)

    func getItemAttributesFromUser(_ placeholder: String, callback: JSValue)
    func getDateFromUser(_ placeholder: String, dateStringTemplate: String?, callback: JSValue)
}

@MainActor
class OutlineEditorWeakProxy: NSObject {
    weak var outlineEditor: OutlineEditor?
    var isEditingCount: UInt = 0

    init(outlineEditor: OutlineEditor) {
        self.outlineEditor = outlineEditor
        super.init()
    }
}

extension OutlineEditorWeakProxy: NativeOutlineEditor {
    var isEditing: Bool {
        return isEditingCount > 0
    }

    var host: OutlineEditorHost? {
        return outlineEditor?.host
    }

    var visibleRect: CGRect {
        assert(!isEditing, "Dont get visibleRect when editing")
        return host?.visibleRect ?? CGRect(x: 0, y: 0, width: 0, height: 0)
    }

    var scrollPoint: CGPoint {
        get {
            assert(!isEditing, "Dont get scrollPoint when editing")
            return visibleRect.origin
        }
        set(point) {
            assert(!isEditing, "Dont set scrollPoint when editing")
            host?.scrollPoint = point
        }
    }

    var selectedRange: NSRange {
        get {
            return host?.selectedRange ?? NSRange(location: 0, length: 0)
        }
        set(range) {
            assert(!isEditing, "Dont set selectedRange when editing")
            host?.selectedRange = range
        }
    }

    func selectWord() {
        host?.selectWord()
    }

    func selectSentence() {
        host?.selectSentence()
    }

    func expandSelection() {
        host?.expandSelection()
    }

    func contractSelection() {
        host?.contractSelection()
    }

    func getRectForRange(_ range: NSRange) -> CGRect {
        assert(!isEditing, "Dont set getRectForRange when editing")
        return host?.rectForRange(range) ?? CGRect(x: 0, y: 0, width: 0, height: 0)
    }

    func getCharacterIndexForPoint(_ point: CGPoint) -> Int {
        return host?.characterIndexForPoint(point) ?? 0
    }

    func scrollRangeToVisible(_ range: NSRange) {
        assert(!isEditing, "Dont set scrollRangeToVisible when editing")
        host?.scrollRangeToVisible(range)
    }

    func invalidateRestorableState() {
        host?.invalidateRestorableEditorState()
    }

    func beginEditing() {
        isEditingCount += 1
        outlineEditor?.textStorage.beginEditing()
    }

    func replaceCharactersInRange(_ range: NSRange, withString string: String) {
        outlineEditor?.textStorage.replaceCharacters(in: range, with: string)
    }

    func invalidateRange(_ range: NSRange) {
        guard let textStorage = outlineEditor?.textStorage else {
            return
        }

        if !textStorage.isUpdatingNative {
            // Problem is that it breaks selection in some case. For example if do a word delete without this check
            // the selection will end up in wrong place... I guess the setAttributes call becomes part of edit, and native
            // behavior is to move selectioin to end of edit.
            //
            // Maybe proper longterm soluiton is to move all seletion management into javascript editor. But that could get complex
            // for marked input cases, right to left text edits, etc. So instead just skip this. Seems to work fine this way anyway.
            // since native editor edits are mostly simple typing that doesn't generally invalidate styoles..

            textStorage.invalidateRange(range)
        }
    }

    func endEditing() {
        isEditingCount -= 1
        outlineEditor?.textStorage.endEditing()
    }

    func focus() {
        host?.focus()
    }

    func importReminders(callback: JSValue) {
        guard let host else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }
        host.importReminders(callback: callback)
    }

    func importReminderCopies(callback: JSValue) {
        guard let host else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }
        host.importReminderCopies(callback: callback)
    }

    func exportToReminders(callback: JSValue) {
        guard let host else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }
        host.exportToReminders(callback: callback)
    }

    func exportCopyToReminders(callback: JSValue) {
        guard let host else {
            _ = callback.selfOrNil()?.call(withArguments: [false])
            return
        }
        host.exportCopyToReminders(callback: callback)
    }

    func getItemAttributesFromUser(_ placeholder: String, callback: JSValue) {
        guard let host else {
            _ = callback.selfOrNil()?.call(withArguments: [])
            return
        }
        host.getItemAttributesFromUser(placeholder, callback: callback)
    }

    func getDateFromUser(_ placeholder: String, dateStringTemplate: String?, callback: JSValue) {
        guard let host else {
            _ = callback.selfOrNil()?.call(withArguments: [])
            return
        }
        host.getDateFromUser(placeholder, dateStringTemplate: dateStringTemplate, callback: callback)
    }
}
