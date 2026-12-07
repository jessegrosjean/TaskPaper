//
//  QuickEntryShortcut.swift
//  TaskPaper
//

import Carbon.HIToolbox
import Cocoa

/// The global shortcut that shows Quick Entry, saved in defaults. There's
/// none until the user records one, since Carbon can't tell whether another
/// app already uses a shortcut.
struct QuickEntryShortcut: Equatable {
    let keyCode: Int
    /// Carbon modifier flags (cmdKey, optionKey, …).
    let modifiers: Int
    let display: String

    @MainActor
    static var saved: QuickEntryShortcut? {
        get {
            guard let dictionary = userDefaults.dictionary(forKey: BQuickEntryShortcut),
                  let keyCode = dictionary["keyCode"] as? Int,
                  let modifiers = dictionary["modifiers"] as? Int,
                  let display = dictionary["display"] as? String
            else {
                return nil
            }
            return QuickEntryShortcut(keyCode: keyCode, modifiers: modifiers, display: display)
        }
        set {
            if let newValue {
                userDefaults.set(["keyCode": newValue.keyCode, "modifiers": newValue.modifiers, "display": newValue.display], forKey: BQuickEntryShortcut)
            } else {
                userDefaults.removeObject(forKey: BQuickEntryShortcut)
            }
            QuickEntryController.shared.updateHotKey()
        }
    }

    init(keyCode: Int, modifiers: Int, display: String) {
        self.keyCode = keyCode
        self.modifiers = modifiers
        self.display = display
    }

    /// Nil unless the key has ⌘, ⌥ or ⌃, or is a function key.
    init?(event: NSEvent) {
        let flags = event.modifierFlags.intersection([.control, .option, .shift, .command])
        let keyCode = Int(event.keyCode)
        let isFunctionKey = Self.functionKeys[keyCode] != nil
        guard !flags.intersection([.control, .option, .command]).isEmpty || isFunctionKey,
              let name = Self.functionKeys[keyCode] ?? Self.keyNames[keyCode] ?? event.characters(byApplyingModifiers: [])?.uppercased(),
              !name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
        else {
            return nil
        }

        var modifiers = 0
        var symbols = ""
        for (flag, carbon, symbol) in [(NSEvent.ModifierFlags.control, controlKey, "⌃"), (.option, optionKey, "⌥"), (.shift, shiftKey, "⇧"), (.command, cmdKey, "⌘")] where flags.contains(flag) {
            modifiers |= carbon
            symbols += symbol
        }
        self.init(keyCode: keyCode, modifiers: modifiers, display: symbols + name)
    }

    private static let keyNames: [Int: String] = [
        kVK_Space: "Space", kVK_Return: "↩", kVK_Tab: "⇥", kVK_Delete: "⌫", kVK_ForwardDelete: "⌦", kVK_Escape: "⎋",
        kVK_LeftArrow: "←", kVK_RightArrow: "→", kVK_UpArrow: "↑", kVK_DownArrow: "↓",
        kVK_Home: "↖", kVK_End: "↘", kVK_PageUp: "⇞", kVK_PageDown: "⇟",
    ]

    private static let functionKeys: [Int: String] = [
        kVK_F1: "F1", kVK_F2: "F2", kVK_F3: "F3", kVK_F4: "F4", kVK_F5: "F5", kVK_F6: "F6", kVK_F7: "F7", kVK_F8: "F8",
        kVK_F9: "F9", kVK_F10: "F10", kVK_F11: "F11", kVK_F12: "F12", kVK_F13: "F13", kVK_F14: "F14", kVK_F15: "F15",
        kVK_F16: "F16", kVK_F17: "F17", kVK_F18: "F18", kVK_F19: "F19", kVK_F20: "F20",
    ]
}

/// Settings' Quick Entry shortcut field. Click, then type a shortcut; while
/// recording, ⌫ clears the shortcut and Esc cancels.
final class QuickEntryShortcutRecorder: NSButton {
    private var isRecording = false {
        didSet {
            QuickEntryController.shared.isRecordingShortcut = isRecording
            updateTitle()
        }
    }

    override init(frame frameRect: NSRect) {
        super.init(frame: frameRect)
        commonInit()
    }

    required init?(coder: NSCoder) {
        super.init(coder: coder)
        commonInit()
    }

    private func commonInit() {
        target = self
        action = #selector(toggleRecording(_:))
        updateTitle()
    }

    override func viewDidMoveToWindow() {
        super.viewDidMoveToWindow()
        updateTitle()
    }

    @objc private func toggleRecording(_: Any?) {
        isRecording.toggle()
        if isRecording {
            window?.makeFirstResponder(self)
        }
    }

    override var acceptsFirstResponder: Bool {
        isRecording || super.acceptsFirstResponder
    }

    override func resignFirstResponder() -> Bool {
        if isRecording {
            isRecording = false
        }
        return super.resignFirstResponder()
    }

    override func performKeyEquivalent(with event: NSEvent) -> Bool {
        guard isRecording, event.type == .keyDown else {
            return super.performKeyEquivalent(with: event)
        }
        record(event)
        return true
    }

    override func keyDown(with event: NSEvent) {
        if isRecording {
            record(event)
        } else {
            super.keyDown(with: event)
        }
    }

    private func record(_ event: NSEvent) {
        let keyCode = Int(event.keyCode)
        let hasModifiers = !event.modifierFlags.intersection([.control, .option, .shift, .command]).isEmpty
        if !hasModifiers, keyCode == kVK_Escape {
            isRecording = false
        } else if !hasModifiers, keyCode == kVK_Delete || keyCode == kVK_ForwardDelete {
            QuickEntryShortcut.saved = nil
            isRecording = false
        } else if let shortcut = QuickEntryShortcut(event: event) {
            QuickEntryShortcut.saved = shortcut
            isRecording = false
        } else {
            NSSound.beep()
        }
    }

    private func updateTitle() {
        if isRecording {
            title = NSLocalizedString("Type Shortcut…", comment: "quick entry shortcut recorder")
        } else {
            title = QuickEntryShortcut.saved?.display ?? NSLocalizedString("Record Shortcut", comment: "quick entry shortcut recorder")
        }
    }
}
