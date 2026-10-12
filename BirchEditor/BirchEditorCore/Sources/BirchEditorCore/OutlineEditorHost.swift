//
//  OutlineEditorHost.swift
//  BirchEditorCore
//

import Foundation
import JavaScriptCore

/// The platform view controller that shows an OutlineEditor. The editor's
/// JavaScript reaches the view through it, for view state and for asking the
/// user things.
@MainActor
public protocol OutlineEditorHost: AnyObject {
    var visibleRect: CGRect { get }
    var scrollPoint: CGPoint { get set }
    var selectedRange: NSRange { get set }

    func selectWord()
    func selectSentence()
    func expandSelection()
    func contractSelection()

    func rectForRange(_ range: NSRange) -> CGRect
    func characterIndexForPoint(_ point: CGPoint) -> Int
    /// Scrolls the selection to visible when the range's location is NSNotFound.
    func scrollRangeToVisible(_ range: NSRange)
    /// Aligns a rect to device pixels for drawing.
    func centerScanRect(_ rect: CGRect) -> CGRect

    func invalidateRestorableEditorState()
    func focus()

    // Each calls back with true when it changed the outline.
    func importReminders(callback: JSValue)
    func importReminderCopies(callback: JSValue)
    func exportToReminders(callback: JSValue)
    func exportCopyToReminders(callback: JSValue)

    /// Calls back with the chosen attribute names, or no arguments if cancelled.
    func getItemAttributesFromUser(_ placeholder: String, callback: JSValue)
    /// Calls back with the chosen date, or no arguments if cancelled.
    func getDateFromUser(_ placeholder: String, dateStringTemplate: String?, callback: JSValue)
}
