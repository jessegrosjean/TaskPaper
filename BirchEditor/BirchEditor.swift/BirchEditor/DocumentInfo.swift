//
//  DocumentInfo.swift
//  BirchEditor
//

import SwiftUI

/// The File ▸ Document Info sheet: the document's format and attachments.
@MainActor
@Observable
final class DocumentInfoModel {
    private(set) var attachments: [OutlineDocument.AttachmentInfo] = []
    let formatName: String
    let isBundle: Bool
    @ObservationIgnored private weak var document: OutlineDocument?
    @ObservationIgnored weak var panel: NSWindow?

    init(document: OutlineDocument) {
        self.document = document
        formatName = document.fileType.flatMap { NSDocumentController.shared.displayName(forType: $0) } ?? ""
        isBundle = TextBundle.isBundleType(document.fileType)
        reload()
    }

    func reload() {
        attachments = document?.attachmentInfos() ?? []
    }

    func open(_ attachment: OutlineDocument.AttachmentInfo) {
        if let url = attachment.fileURL {
            NSWorkspace.shared.open(url)
        }
    }

    func showInFinder(_ attachment: OutlineDocument.AttachmentInfo) {
        if let url = attachment.fileURL {
            NSWorkspace.shared.activateFileViewerSelecting([url])
        }
    }

    func rename(_ attachment: OutlineDocument.AttachmentInfo) {
        document?.promptToRenameAttachment(named: attachment.name, in: panel) { [weak self] _ in
            self?.reload()
        }
    }

    func trash(_ attachment: OutlineDocument.AttachmentInfo) {
        do {
            try document?.trashAttachment(named: attachment.name)
        } catch {
            if let panel {
                NSAlert(error: error).beginSheetModal(for: panel)
            }
        }
        reload()
    }

    func showReferences(_ attachment: OutlineDocument.AttachmentInfo) {
        let document = document
        close()
        // Let the sheet close before the filter reflows the outline.
        DispatchQueue.main.async {
            document?.showReferences(toAttachmentNamed: attachment.name)
        }
    }

    func close() {
        if let panel {
            panel.sheetParent?.endSheet(panel)
        }
    }
}

struct DocumentInfoView: View {
    let model: DocumentInfoModel

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Document Info")
                .font(.headline)
            LabeledContent("Format:", value: model.formatName)
            attachmentsSection
            HStack {
                Spacer()
                Button {
                    model.close()
                } label: {
                    Text("OK").frame(width: 65)
                }
                .keyboardShortcut(.defaultAction)
            }
        }
        .padding(20)
        .frame(width: 460)
        .onExitCommand {
            model.close()
        }
    }

    private var attachmentsSection: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("Attachments:")
            if !model.isBundle {
                Text("Plain TaskPaper documents don’t store attachments. Adding a file converts the document to a text bundle.")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            } else if model.attachments.isEmpty {
                Text("No attachments")
                    .foregroundStyle(.secondary)
            } else {
                Text("Use an attachment’s shortcut menu to open, rename, or move it to the Trash. Drag one into the outline to link to it again.")
                    .font(.caption)
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.bottom, 4)
                // A bare ScrollView collapses under NSHostingView sizing, so only long lists scroll.
                if model.attachments.count <= 8 {
                    rows
                } else {
                    ScrollView {
                        rows
                    }
                    .frame(height: 220)
                }
            }
        }
    }

    private var rows: some View {
        VStack(alignment: .leading, spacing: 4) {
            ForEach(model.attachments) { attachment in
                row(attachment)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func row(_ attachment: OutlineDocument.AttachmentInfo) -> some View {
        HStack {
            Image(systemName: "paperclip")
                .foregroundStyle(.secondary)
            Text(attachment.name)
                .lineLimit(1)
                .truncationMode(.middle)
            if let fileSize = attachment.fileSize {
                Text(Int64(fileSize), format: .byteCount(style: .file))
                    .foregroundStyle(.secondary)
            }
            Spacer()
            referencesButton(attachment)
        }
        .contentShape(Rectangle())
        .onDrag {
            attachment.fileURL.map { NSItemProvider(object: $0 as NSURL) } ?? NSItemProvider()
        }
        .contextMenu {
            if attachment.fileURL != nil {
                Button("Open") {
                    model.open(attachment)
                }
                Button("Show in Finder") {
                    model.showInFinder(attachment)
                }
                Divider()
            }
            Button("Rename…") {
                model.rename(attachment)
            }
            Button("Move to Trash") {
                model.trash(attachment)
            }
        }
    }

    private func referencesButton(_ attachment: OutlineDocument.AttachmentInfo) -> some View {
        let count = attachment.referenceCount
        return Button {
            model.showReferences(attachment)
        } label: {
            Text(count == 0 ? "Not referenced" : count == 1 ? "1 reference" : "\(count) references")
                .foregroundStyle(count > 0 ? AnyShapeStyle(.tint) : AnyShapeStyle(.secondary))
        }
        .buttonStyle(.plain)
        .disabled(count == 0)
        .help(count > 0 ? "Show the items that link to this attachment" : "No items link to this attachment")
    }
}

extension OutlineDocument {
    @IBAction func showDocumentInfo(_: Any?) {
        guard let window = windowForSheet else {
            return
        }
        let panel = NSPanel(contentRect: .zero, styleMask: [.titled, .fullSizeContentView], backing: .buffered, defer: true)
        let model = DocumentInfoModel(document: self)
        model.panel = panel
        panel.contentView = NSHostingView(rootView: DocumentInfoView(model: model))
        window.beginSheet(panel)
    }
}
