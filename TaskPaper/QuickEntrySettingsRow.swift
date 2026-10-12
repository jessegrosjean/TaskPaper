//
//  QuickEntrySettingsRow.swift
//  TaskPaper
//

import SwiftUI

/// Settings' Quick Entry row: the global shortcut and the inbox document.
struct QuickEntrySettingsRow: View {
    @State private var inboxURL = QuickEntryInbox.url

    var body: some View {
        SettingsRow("Quick Entry") {
            ShortcutRecorder()
                .fixedSize()
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Button("Choose Inbox…") {
                    if let window = NSApp.keyWindow {
                        Task {
                            await QuickEntryInbox.choose(attachedTo: window)
                        }
                    }
                }
                Text(inboxURL?.lastPathComponent ?? String(localized: "No inbox chosen"))
                    .foregroundStyle(inboxURL == nil ? .secondary : .primary)
                    .lineLimit(1)
                    .truncationMode(.middle)
                    .help(inboxURL?.path ?? "")
            }
            .onReceive(NotificationCenter.default.publisher(for: QuickEntryInbox.didChangeNotification)) { _ in
                inboxURL = QuickEntryInbox.url
            }
            SettingsCaption("The shortcut shows Quick Entry from any app; while recording, Delete clears it. Quick Entry adds to the Inbox project of the inbox document.")
        }
    }

    /// The AppKit recorder, which takes key events as first responder.
    private struct ShortcutRecorder: NSViewRepresentable {
        func makeNSView(context _: Context) -> QuickEntryShortcutRecorder {
            let recorder = QuickEntryShortcutRecorder(frame: .zero)
            recorder.bezelStyle = .push
            return recorder
        }

        func updateNSView(_: QuickEntryShortcutRecorder, context _: Context) {}
    }
}
