//
//  OutlineDocument+Attachments.swift
//  BirchEditor
//

import BirchOutline
import Cocoa
import UniformTypeIdentifiers
import os

private let log = Logger(subsystem: "com.hogbaysoftware.TaskPaper", category: "Attachments")

enum AttachmentChoice {
    case attach
    case link
    case cancel
}

extension OutlineDocument {
    /// Calls back with `.attach` once the document is a bundle. Untitled
    /// documents convert silently; saved plain files ask first, offering to
    /// insert links instead when `allowsLink`.
    func ensureBundleForAttachments(allowsLink: Bool, completionHandler: @escaping @MainActor (AttachmentChoice) -> Void) {
        if TextBundle.isBundleType(fileType) {
            completionHandler(.attach)
            return
        }

        guard let fileURL else {
            convertToBundle { error in
                completionHandler(error == nil ? .attach : .cancel)
            }
            return
        }

        let newName = fileURL.deletingPathExtension().appendingPathExtension(TextBundle.pathExtension).lastPathComponent
        let alert = NSAlert()
        alert.messageText = String(localized: "Convert “\(fileURL.lastPathComponent)” to “\(newName)”?")
        alert.addButton(withTitle: String(localized: "Convert and Attach"))
        if allowsLink {
            alert.informativeText = String(localized: "Attached files are stored in a TaskPaper text bundle. You can insert a link to the file instead, which leaves the document unchanged.")
            alert.addButton(withTitle: String(localized: "Insert Link"))
            alert.addButton(withTitle: String(localized: "Cancel"))
            // NSAlert only gives Escape to the second of two buttons.
            alert.buttons[2].keyEquivalent = "\u{1b}"
        } else {
            alert.informativeText = String(localized: "Attached files are stored in a TaskPaper text bundle.")
            alert.addButton(withTitle: String(localized: "Cancel"))
        }

        let handle: @MainActor (NSApplication.ModalResponse) -> Void = { [weak self] response in
            switch response {
            case .alertFirstButtonReturn:
                self?.convertToBundle { error in
                    if let error, (error as? CocoaError)?.code != .userCancelled {
                        self?.presentError(error)
                    }
                    completionHandler(error == nil ? .attach : .cancel)
                }
            case .alertSecondButtonReturn where allowsLink:
                completionHandler(.link)
            default:
                completionHandler(.cancel)
            }
        }

        if let window = windowForSheet {
            alert.beginSheetModal(for: window, completionHandler: handle)
        } else {
            handle(alert.runModal())
        }
    }

    /// Converts to a bundle with an in-place save; `NSIsRelatedItemType` lets
    /// the sandbox approve the rename. Without that grant (dev builds) the
    /// rename doesn't take, so this falls back to a save panel.
    func convertToBundle(completionHandler: @escaping @MainActor (Error?) -> Void) {
        guard !TextBundle.isBundleType(fileType) else {
            completionHandler(nil)
            return
        }

        let oldType = fileType
        let oldURL = fileURL

        // Set before fileType, whose didSet clears it for plain types.
        textBundle = TextBundle()
        fileType = TextBundle.typeIdentifier
        updateChangeCount(.changeDone)

        guard let oldURL else {
            completionHandler(nil)
            return
        }

        let rollback: @MainActor () -> Void = { [weak self] in
            self?.fileType = oldType
        }

        let box = ConversionCompletionBox { [weak self] didSave in
            guard let self else {
                return
            }
            if didSave, TextBundle.isBundleType(self.fileType), self.fileURL?.pathExtension == TextBundle.pathExtension {
                completionHandler(nil)
                return
            }
            self.convertToBundleViaSavePanel(from: oldURL, rollback: rollback, completionHandler: completionHandler)
        }

        save(withDelegate: self, didSave: #selector(conversionDocument(_:didSave:contextInfo:)), contextInfo: Unmanaged.passRetained(box).toOpaque())
    }

    @objc private func conversionDocument(_: NSDocument, didSave: Bool, contextInfo: UnsafeMutableRawPointer?) {
        guard let contextInfo else {
            return
        }
        Unmanaged<ConversionCompletionBox>.fromOpaque(contextInfo).takeRetainedValue().completion(didSave)
    }

    private func convertToBundleViaSavePanel(from oldURL: URL, rollback: @escaping @MainActor () -> Void, completionHandler: @escaping @MainActor (Error?) -> Void) {
        let panel = NSSavePanel()
        panel.directoryURL = oldURL.deletingLastPathComponent()
        panel.nameFieldStringValue = oldURL.deletingPathExtension().appendingPathExtension(TextBundle.pathExtension).lastPathComponent
        if let type = UTType(TextBundle.typeIdentifier) {
            panel.allowedContentTypes = [type]
        }
        panel.message = String(localized: "Save the converted document.")
        panel.prompt = String(localized: "Convert")

        let handle: @MainActor (NSApplication.ModalResponse) -> Void = { [weak self] response in
            guard let self, response == .OK, let url = panel.url else {
                rollback()
                completionHandler(CocoaError(.userCancelled))
                return
            }
            self.save(to: url, ofType: TextBundle.typeIdentifier, for: .saveAsOperation) { error in
                if error != nil {
                    rollback()
                }
                completionHandler(error)
            }
        }

        if let window = windowForSheet {
            panel.beginSheetModal(for: window, completionHandler: handle)
        } else {
            handle(panel.runModal())
        }
    }

    // MARK: - Adding

    /// Copies files and folders into the bundle's assets; returns their
    /// `./assets/…` paths. Files already in the assets folder aren't copied again.
    func addAttachments(fileURLs: [URL]) -> [String] {
        var added = false
        let paths = fileURLs.compactMap { copyAttachment($0, added: &added) }
        if added {
            flushAttachments()
        }
        return paths
    }

    private func copyAttachment(_ url: URL, added: inout Bool) -> String? {
        if let existing = existingAttachmentPath(forFileURL: url) {
            return existing
        }
        do {
            let wrapper = try FileWrapper(url: url, options: .immediate)
            added = true
            return addAsset(preferredName: url.lastPathComponent, fileWrapper: wrapper)
        } catch {
            log.error("Couldn't attach \(url.path, privacy: .private): \(error.localizedDescription, privacy: .public)")
            return nil
        }
    }

    func addAttachment(imageData: Data, type: NSPasteboard.PasteboardType) -> String {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.dateFormat = "yyyy-MM-dd-HH.mm.ss"
        let pathExtension = type == .png ? "png" : "tiff"
        let path = addAsset(preferredName: "pasted-image-\(formatter.string(from: Date())).\(pathExtension)", fileWrapper: FileWrapper(regularFileWithContents: imageData))
        flushAttachments()
        return path
    }

    func existingAttachmentPath(forFileURL url: URL) -> String? {
        guard let fileURL, TextBundle.isBundleType(fileType) else {
            return nil
        }
        let assetsURL = fileURL.appendingPathComponent("assets", isDirectory: true).standardizedFileURL.resolvingSymlinksInPath()
        let resolved = url.standardizedFileURL.resolvingSymlinksInPath()
        guard resolved.deletingLastPathComponent().path == assetsURL.path, textBundle?.containsAsset(named: resolved.lastPathComponent) == true else {
            return nil
        }
        return TextBundle.linkPath(forAssetName: resolved.lastPathComponent)
    }

    // MARK: - Renaming

    /// The asset a `./assets/…` link path names, when this bundle has it.
    func attachmentName(forLinkPath path: String) -> String? {
        guard TextBundle.isBundleType(fileType) else {
            return nil
        }
        let relativePath = path.hasPrefix("./") ? String(path.dropFirst(2)) : path
        guard relativePath.hasPrefix("assets/") else {
            return nil
        }
        let name = String(relativePath.dropFirst("assets/".count))
        guard !name.isEmpty, !name.contains("/"), textBundle?.containsAsset(named: name) == true else {
            return nil
        }
        return name
    }

    /// The asset a link attribute value names: a `path:` link into this bundle's assets.
    func attachmentName(forLink link: Any?) -> String? {
        guard let link = link as? String, link.hasPrefix("path:") else {
            return nil
        }
        return attachmentName(forLinkPath: String(link.dropFirst("path:".count)))
    }

    /// The linked attachment's file in the saved package; nil before the first save.
    func attachmentURL(forLink link: Any?) -> URL? {
        guard let name = attachmentName(forLink: link), let fileURL else {
            return nil
        }
        let url = fileURL.appendingPathComponent("assets", isDirectory: true).appendingPathComponent(name)
        return FileManager.default.fileExists(atPath: url.path) ? url : nil
    }

    /// Renames an attachment and rewrites the links to it; returns the new
    /// file name. Undo restores the links but not the file name.
    func renameAttachment(named name: String, to preferredName: String) -> String? {
        guard let newName = textBundle?.renameAsset(named: name, preferredName: preferredName) else {
            return nil
        }
        guard newName != name else {
            return name
        }

        let renames = [TextBundle.linkPath(forAssetName: name): TextBundle.linkPath(forAssetName: newName)]
        outline.groupUndo {
            for item in self.outline.items {
                let body = item.body
                let renamed = TextBundle.replacingLinks(in: body, renames: renames)
                if renamed != body {
                    item.body = renamed
                }
            }
        }
        flushAttachments()
        return newName
    }

    @objc func renameAttachment(_ sender: NSMenuItem) {
        if let name = sender.representedObject as? String {
            promptToRenameAttachment(named: name, in: windowForSheet)
        }
    }

    /// Asks for a new name, then renames; calls back with the new name, or nil
    /// when cancelled.
    func promptToRenameAttachment(named name: String, in window: NSWindow?, completionHandler: @escaping @MainActor (String?) -> Void = { _ in }) {
        let field = NSTextField(string: name)
        field.frame = NSRect(x: 0, y: 0, width: 280, height: 24)
        let alert = NSAlert()
        alert.messageText = String(localized: "Rename Attachment")
        alert.informativeText = String(localized: "Links to “\(name)” in this document change to the new name.")
        alert.accessoryView = field
        alert.addButton(withTitle: String(localized: "Rename"))
        alert.addButton(withTitle: String(localized: "Cancel"))
        alert.window.initialFirstResponder = field

        let handle: @MainActor (NSApplication.ModalResponse) -> Void = { [weak self] response in
            let preferredName = field.stringValue.trimmingCharacters(in: .whitespacesAndNewlines)
            guard response == .alertFirstButtonReturn, !preferredName.isEmpty else {
                completionHandler(nil)
                return
            }
            let newName = self?.renameAttachment(named: name, to: preferredName)
            if newName == nil {
                NSSound.beep()
            }
            completionHandler(newName)
        }

        if let window {
            alert.beginSheetModal(for: window, completionHandler: handle)
        } else {
            handle(alert.runModal())
        }
    }

    // MARK: - Copying Between Documents

    /// Pasteboard data for the saved attachment files `text` links to, or nil
    /// when it links to none.
    func attachmentPasteboardData(linkedFrom text: String) -> Data? {
        guard let fileURL, TextBundle.isBundleType(fileType), let names = textBundle?.assetsWrapper?.fileWrappers?.keys else {
            return nil
        }
        let assetsURL = fileURL.appendingPathComponent("assets", isDirectory: true)
        var files: [String: URL] = [:]
        for name in names {
            let path = TextBundle.linkPath(forAssetName: name)
            let url = assetsURL.appendingPathComponent(name)
            if !TextBundle.linkRanges(in: text, path: path).isEmpty, FileManager.default.fileExists(atPath: url.path) {
                files[path] = url
            }
        }
        return files.isEmpty ? nil : AttachmentPasteboardData(packageURL: fileURL, files: files).data
    }

    /// Copies another document's attachment files into this bundle and
    /// rewrites the items' links to the copies' names.
    func importAttachments(_ files: [String: URL], into items: [ItemType]) {
        var added = false
        var renames: [String: String] = [:]
        for (path, url) in files.sorted(by: { $0.key < $1.key }) {
            guard let newPath = identicalAttachmentPath(for: url) ?? copyAttachment(url, added: &added) else {
                continue
            }
            if newPath != path {
                renames[path] = newPath
            }
        }
        if added {
            flushAttachments()
        }
        guard !renames.isEmpty else {
            return
        }
        var seen: Set<String> = []
        for item in items.flatMap({ [$0] + $0.descendants }) where seen.insert(item.id).inserted {
            let body = item.body
            let renamed = TextBundle.replacingLinks(in: body, renames: renames)
            if renamed != body {
                item.body = renamed
            }
        }
    }

    /// An attachment with the same contents, so pasting the same items again
    /// doesn't copy their files again.
    private func identicalAttachmentPath(for url: URL) -> String? {
        guard
            let wrappers = textBundle?.assetsWrapper?.fileWrappers,
            let size = (try? url.resourceValues(forKeys: [.fileSizeKey]))?.fileSize
        else {
            return nil
        }
        var contents: Data?
        for (name, wrapper) in wrappers.sorted(by: { $0.key < $1.key }) where wrapper.isRegularFile {
            let wrapperSize = (wrapper.fileAttributes[FileAttributeKey.size.rawValue] as? NSNumber)?.intValue ?? wrapper.regularFileContents?.count
            guard wrapperSize == size else {
                continue
            }
            contents = contents ?? (try? Data(contentsOf: url))
            if let contents, wrapper.regularFileContents == contents {
                return TextBundle.linkPath(forAssetName: name)
            }
        }
        return nil
    }

    // MARK: - Listing and Removing

    struct AttachmentInfo: Identifiable, Hashable {
        var id: String { name }
        let name: String
        /// Where the attachment is in the saved package; nil before the first save.
        let fileURL: URL?
        /// Nil for folders.
        let fileSize: Int?
        /// The number of items that link to the attachment.
        let referenceCount: Int
    }

    func attachmentInfos() -> [AttachmentInfo] {
        guard let wrappers = textBundle?.assetsWrapper?.fileWrappers, !wrappers.isEmpty else {
            return []
        }
        let bodies = outline.items.map(\.body)
        let assetsURL = TextBundle.isBundleType(fileType) ? fileURL?.appendingPathComponent("assets", isDirectory: true) : nil
        return wrappers.sorted { $0.key.localizedStandardCompare($1.key) == .orderedAscending }.map { name, wrapper in
            let path = TextBundle.linkPath(forAssetName: name)
            var fileSize: Int?
            if wrapper.isRegularFile {
                // Wrappers read from disk carry their size; new ones hold their contents.
                fileSize = (wrapper.fileAttributes[FileAttributeKey.size.rawValue] as? NSNumber)?.intValue ?? wrapper.regularFileContents?.count
            }
            return AttachmentInfo(
                name: name,
                fileURL: assetsURL?.appendingPathComponent(name),
                fileSize: fileSize,
                referenceCount: bodies.filter { !TextBundle.linkRanges(in: $0, path: path).isEmpty }.count
            )
        }
    }

    /// Moves an attachment to the Trash. Links to it are left as they are.
    func trashAttachment(named name: String) throws {
        // Trash first, so a failure leaves the attachment in place.
        if let fileURL, TextBundle.isBundleType(fileType) {
            let url = fileURL.appendingPathComponent("assets", isDirectory: true).appendingPathComponent(name)
            if FileManager.default.fileExists(atPath: url.path) {
                try FileManager.default.trashItem(at: url, resultingItemURL: nil)
            }
        }
        if textBundle?.removeAsset(named: name) == true {
            flushAttachments()
        }
    }

    /// Filters the frontmost editor to the items that link to an attachment.
    func showReferences(toAttachmentNamed name: String) {
        outlineEditorForSheet?.itemPathFilter = TextBundle.itemPath(matchingLinksTo: TextBundle.linkPath(forAssetName: name))
    }

    private func addAsset(preferredName: String, fileWrapper: FileWrapper) -> String {
        var bundle = textBundle ?? TextBundle()
        let path = bundle.addAsset(preferredName: preferredName, fileWrapper: fileWrapper)
        textBundle = bundle
        return "./" + path
    }

    // Flush so the assets exist on disk, and links to them open, right away.
    private func flushAttachments() {
        updateChangeCount(.changeDone)
        if fileURL != nil {
            autosave(withImplicitCancellability: true) { _ in }
        }
    }
}

extension OutlineDocument: NSOpenSavePanelDelegate {
    // Saving a bundle with attachments as a plain file leaves them behind. The
    // panel's content type, not the URL extension, is reliable for the
    // package type in dev builds.
    func panel(_ sender: Any, validate url: URL) throws {
        let selectedType = (sender as? NSSavePanel)?.currentContentType
        let toBundle = selectedType.map { $0.identifier == TextBundle.typeIdentifier } ?? (url.pathExtension == TextBundle.pathExtension)
        guard !toBundle, textBundle?.assetsWrapper != nil else {
            return
        }

        let typeName = selectedType.flatMap { NSDocumentController.shared.displayName(forType: $0.identifier) ?? $0.localizedDescription } ?? url.pathExtension
        let alert = NSAlert()
        alert.messageText = String(localized: "This document has attachments in its assets folder.")
        alert.informativeText = String(localized: "The attachment files will not be included if you save as \(typeName).")
        alert.addButton(withTitle: String(localized: "Save Anyway"))
        alert.addButton(withTitle: String(localized: "Cancel"))
        alert.alertStyle = .warning
        guard alert.runModal() == .alertFirstButtonReturn else {
            throw CocoaError(.userCancelled)
        }
    }
}

extension NSPasteboard.PasteboardType {
    /// The attachment files that copied or dragged items link to.
    static let attachments = NSPasteboard.PasteboardType("com.hogbaysoftware.taskpaper.attachments")
}

/// The source package and its attachment files, keyed by the link paths the
/// copied text uses.
struct AttachmentPasteboardData {
    let packageURL: URL
    let files: [String: URL]

    init(packageURL: URL, files: [String: URL]) {
        self.packageURL = packageURL
        self.files = files
    }

    init?(data: Data) {
        guard
            let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
            let package = json["package"] as? String,
            let files = json["files"] as? [String: String]
        else {
            return nil
        }
        packageURL = URL(fileURLWithPath: package)
        self.files = files.mapValues { URL(fileURLWithPath: $0) }
    }

    var data: Data {
        let json: [String: Any] = ["package": packageURL.path, "files": files.mapValues(\.path)]
        return (try? JSONSerialization.data(withJSONObject: json, options: [.sortedKeys])) ?? Data()
    }

    @MainActor
    func isFrom(_ document: OutlineDocument) -> Bool {
        guard let fileURL = document.fileURL else {
            return false
        }
        return fileURL.standardizedFileURL.resolvingSymlinksInPath().path == packageURL.standardizedFileURL.resolvingSymlinksInPath().path
    }
}

private final class ConversionCompletionBox {
    let completion: @MainActor (Bool) -> Void

    init(completion: @escaping @MainActor (Bool) -> Void) {
        self.completion = completion
    }
}
