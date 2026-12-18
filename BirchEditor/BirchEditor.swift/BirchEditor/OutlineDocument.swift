//
//  Document.swift
//  Birch
//
//  Created by Jesse Grosjean on 5/26/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchEditorCore
import BirchOutline
import Cocoa

class OutlineDocument: NSDocument {
    var outline: OutlineType!
    var presentedItemDidChangeDebouncer: Debouncer?
    var editorDefaultRestorableState: String?
    var isUpdatingChangeCountFromOutline = false
    var isUpdatingChangeCountFromDocument = false
    var windowForSheetHack: NSWindow?
    var isReverting = false

    /// The package state of a `.taskpaperd` document; nil for plain files.
    var textBundle: TextBundle?

    // Set on the main thread: this document reads and writes synchronously.
    override var fileType: String? {
        didSet {
            MainActor.assumeIsolated {
                if !TextBundle.isBundleType(fileType) {
                    textBundle = nil
                }
            }
        }
    }

    /// The serialization type; a bundle's text is TaskPaper.
    nonisolated static func contentType(forFileType typeName: String?) -> String {
        TextBundle.isBundleType(typeName) ? TextBundle.contentTypeIdentifier : typeName ?? ""
    }

    convenience init(type typeName: String) throws {
        self.init()
        fileType = typeName
        if userDefaults.bool(forKey: BShowWelcomeText) {
            if let url = Bundle.main.url(forResource: "Welcome", withExtension: "txt") {
                let string = try NSString(contentsOf: url, encoding: String.Encoding.utf8.rawValue)
                if let data = string.data(using: String.Encoding.utf8.rawValue) {
                    try read(from: data, ofType: typeName)
                }
            }
        }
    }

    fileprivate var disposable: DisposableType?

    var outlineRuntimeType: String {
        return "notype"
    }

    override init() {
        super.init()
        undoManager = nil
        outline = BirchOutline.sharedContext.createOutline(outlineRuntimeType, content: nil)
        presentedItemDidChangeDebouncer = Debouncer(delay: 0.5, callback: { [weak self] in
            self?.manualRefreshDocumentFromDisk()
        })
        disposable = outline.onDidUpdateChangeCount { [weak self] changeKind in
            if let strongSelf = self {
                if !strongSelf.isUpdatingChangeCountFromDocument {
                    strongSelf.isUpdatingChangeCountFromOutline = true
                    strongSelf.updateChangeCount(changeKind.toCocoaChangeKind())
                    strongSelf.isUpdatingChangeCountFromOutline = false
                }
            }
        }
    }

    // NSDocument can be released off the main thread (e.g. on its "NSDocument
    // Version Cleanup" queue); an isolated deinit then runs on main.
    isolated deinit {
        disposable?.dispose()
        presentedItemDidChangeDebouncer?.cancel()
    }

    // MARK: - Data

    override class var autosavesInPlace: Bool {
        return true
    }

    override class func canConcurrentlyReadDocuments(ofType _: String) -> Bool {
        return false
    }

    override func updateChangeCount(withToken changeCountToken: Any, for saveOperation: NSDocument.SaveOperationType) {
        super.updateChangeCount(withToken: changeCountToken, for: saveOperation)

        // Must bread undo coalescing after save so that future edits aren't just coalested into the previous mutation. If that happens then
        // change count never updates (unless do some other edit that breaks undo coalescing) and those last coalested changes wont be
        // autosaved if user quits app without explictly saving.

        outline.breakUndoCoalescing()
    }

    override func updateChangeCount(_ changeType: NSDocument.ChangeType) {
        super.updateChangeCount(changeType)

        if !isUpdatingChangeCountFromOutline {
            if let changeKind = ChangeKind(changeKind: changeType) {
                isUpdatingChangeCountFromDocument = true
                outline.updateChangeCount(changeKind)
                isUpdatingChangeCountFromDocument = false
            }
        }
    }

    override func canAsynchronouslyWrite(to _: URL, ofType _: String, for _: NSDocument.SaveOperationType) -> Bool {
        return false
    }

    // NSDocument's reading/writing primitives are nonisolated so documents
    // can opt into concurrent I/O; this document opts out
    // (canConcurrentlyReadDocuments/canAsynchronouslyWrite are false), so they
    // run on the main thread and may assert isolation.
    override func write(to url: URL, ofType typeName: String) throws {
        try super.write(to: url, ofType: typeName)
        MainActor.assumeIsolated {
            _ = url.setExtendedAttribute(string: outline.serializedMetadata, forName: "com.taskpaper.outline.metadata")
            if let outlineEditor = outlineEditorForSheet {
                _ = url.setExtendedAttribute(string: outlineEditor.serializedRestorableState, forName: "com.taskpaper.editor.defaultRestorableState.\(NSUserName())")
            }
        }
    }

    override func data(ofType typeName: String) throws -> Data {
        let options: [String: Any] = ["type": Self.contentType(forFileType: typeName)]
        // Eventaully need to be smarter hear... handle case where we want to embed metadata inside
        // document format... so must past in as options?
        // if let serializedRestorableState = activeOutlineEditor?.serializedRestorableState {
        //    for key in restorableState.keys {
        //        options[key] = restorableState[key]
        //    }
        // }
        return MainActor.assumeIsolated {
            outline.serialize(options).data(using: String.Encoding.utf8)!
        }
    }

    override func revert(toContentsOf url: URL, ofType typeName: String) throws {
        isReverting = true
        try super.revert(toContentsOf: url, ofType: typeName)
        isReverting = false
    }

    override func read(from url: URL, ofType typeName: String) throws {
        try super.read(from: url, ofType: typeName)

        MainActor.assumeIsolated {
            if !isReverting {
                if let serializedMetadata = url.extendedAttributeString(forName: "com.taskpaper.outline.metadata") {
                    outline.serializedMetadata = serializedMetadata
                    updateChangeCount(.changeCleared)
                }

                if let serializedRestorableState = url.extendedAttributeString(forName: "com.taskpaper.editor.defaultRestorableState.\(NSUserName())") {
                    editorDefaultRestorableState = serializedRestorableState
                    outlineEditorForSheet?.serializedRestorableState = serializedRestorableState
                }
            }
        }
    }

    override func read(from data: Data, ofType typeName: String) throws {
        guard let string = NSString(data: data, encoding: String.Encoding.utf8.rawValue) else {
            throw BirchError.runtimeError("Failed to decode string as utf8")
        }
        MainActor.assumeIsolated {
            outline.reloadSerialization(string as String, options: ["type": Self.contentType(forFileType: typeName) as Any])
        }
    }

    override func read(from fileWrapper: FileWrapper, ofType typeName: String) throws {
        guard TextBundle.isBundleType(typeName) else {
            try super.read(from: fileWrapper, ofType: typeName)
            return
        }
        // A flat file with a package extension throws here, so it never opens.
        let bundle = try TextBundle(fileWrapper: fileWrapper)
        try read(from: bundle.textData, ofType: typeName)
        nonisolated(unsafe) let unsafeBundle = bundle
        MainActor.assumeIsolated {
            textBundle = unsafeBundle
        }
    }

    override func fileWrapper(ofType typeName: String) throws -> FileWrapper {
        guard TextBundle.isBundleType(typeName) else {
            return try super.fileWrapper(ofType: typeName)
        }
        let textData = try data(ofType: typeName)
        nonisolated(unsafe) var wrapper: FileWrapper?
        try MainActor.assumeIsolated {
            var bundle = textBundle ?? TextBundle()
            bundle.textData = textData
            textBundle = bundle
            wrapper = try bundle.fileWrapper(replacingTextData: textData, creatorIdentifier: Bundle.main.bundleIdentifier ?? "com.hogbaysoftware.TaskPaper")
        }
        return wrapper!
    }

    // The bundle type is offered only to bundles (and documents converting to
    // one); others become bundles by adding an attachment.
    override func writableTypes(for saveOperation: NSDocument.SaveOperationType) -> [String] {
        var types = super.writableTypes(for: saveOperation)
        if !TextBundle.isBundleType(fileType) {
            types.removeAll { TextBundle.isBundleType($0) }
        }
        return types
    }

    override func prepareSavePanel(_ savePanel: NSSavePanel) -> Bool {
        guard super.prepareSavePanel(savePanel) else {
            return false
        }
        if textBundle?.assetsWrapper != nil {
            savePanel.delegate = self
        }
        return true
    }

    // MARK: - File Refresh

    // NSFilePresenter callback; arrives off-main and hops to the main queue.
    override func presentedItemDidChange() {
        super.presentedItemDidChange()
        OperationQueue.main.addOperation { [weak self] in
            MainActor.assumeIsolated {
                self?.presentedItemDidChangeDebouncer?.call()
            }
        }
    }

    // A package's text file and attachments change as subitems. No super
    // call: NSDocument doesn't implement this optional NSFilePresenter method.
    override nonisolated func presentedSubitemDidChange(at url: URL) {
        guard url.deletingPathExtension().lastPathComponent.lowercased() == "text" else {
            OperationQueue.main.addOperation {
                MainActor.assumeIsolated {
                    AttachmentThumbnails.setNeedsDisplay()
                }
            }
            return
        }
        OperationQueue.main.addOperation { [weak self] in
            MainActor.assumeIsolated {
                self?.presentedItemDidChangeDebouncer?.call()
            }
        }
    }

    @objc func manualRefreshDocumentFromDisk() {
        guard !hasUnautosavedChanges else {
            return
        }

        performAsynchronousFileAccess { [weak self] completionHandler in
            guard let `self` = self, let fileURL = self.fileURL, !self.hasUnautosavedChanges else {
                completionHandler()
                return
            }

            let fileCoordinator = NSFileCoordinator(filePresenter: self)
            var coordinatorError: NSError?
            fileCoordinator.coordinate(readingItemAt: fileURL, options: .withoutChanges, error: &coordinatorError) { newURL in
                if let textBundle = self.textBundle {
                    self.refreshBundleFromDisk(at: newURL, textData: textBundle.textData)
                    return
                }

                guard let fileModificationDate = self.fileModificationDate, !self.hasUnautosavedChanges else {
                    return
                }

                var newFileModificationDate: AnyObject?
                _ = try? (newURL as NSURL).getResourceValue(&newFileModificationDate, forKey: URLResourceKey.contentModificationDateKey)
                if let newFileModificationDate = newFileModificationDate as? Date, newFileModificationDate != fileModificationDate {
                    if newFileModificationDate.timeIntervalSince(fileModificationDate) >= 0.5 {
                        do {
                            try self.revert(toContentsOf: newURL, ofType: self.fileType ?? "")
                        } catch {
                            DispatchQueue.main.async {
                                self.presentError(error)
                            }
                        }
                    } else {
                        self.perform(#selector(self.manualRefreshDocumentFromDisk), with: nil, afterDelay: 0.5)
                    }
                }
            }

            completionHandler()

            if let error = coordinatorError {
                self.presentError(error)
            }
        }
    }

    // Editing text.taskpaper in place leaves the package's date alone, so
    // compare its bytes instead. Asset changes never look like edits.
    private func refreshBundleFromDisk(at url: URL, textData: Data) {
        guard !hasUnautosavedChanges, let diskTextData = try? TextBundle.readTextData(atPackageURL: url) else {
            return
        }
        if diskTextData == textData {
            fileModificationDate = (try? url.resourceValues(forKeys: [.contentModificationDateKey]))?.contentModificationDate
            return
        }
        do {
            try revert(toContentsOf: url, ofType: fileType ?? "")
        } catch {
            DispatchQueue.main.async {
                self.presentError(error)
            }
        }
    }

    // MARK: - Window Controllers

    override var windowForSheet: NSWindow? {
        // In a roundabout way windowForSheet is responsible for determining if new windows should show autosave button
        // which is the button used to indicate "Edited" status. Default machinery seems to always favor first document for that
        // other documents are expected to be panels I guess. This hack is used to make sure window freshkty added to document reports
        // true to windowForSheet so that it gets that autosave button adn shows edited status.
        if let window = windowForSheetHack {
            return window
        }

        var mainWindow: NSWindow?
        var canBeMainWindows = [NSWindow]()

        for each in windowControllers {
            if let _ = each as? OutlineEditorHolderType {
                if let eachWindow = each.window {
                    if eachWindow.isKeyWindow, eachWindow.isMainWindow {
                        return eachWindow
                    } else if eachWindow.isMainWindow {
                        mainWindow = eachWindow
                    } else if eachWindow.canBecomeMain {
                        canBeMainWindows.append(eachWindow)
                    }
                }
            }
        }

        if mainWindow != nil {
            return mainWindow
        }

        return canBeMainWindows.sorted { $0.orderedIndex < $1.orderedIndex }.first ?? super.windowForSheet
    }

    var outlineEditorForSheet: OutlineEditorType? {
        return (windowForSheet?.windowController as? OutlineEditorWindowController)?.outlineEditor
    }

    @IBAction func newWindowController(_ sender: Any?) {
        let windowController = makeWindowController()

        addWindowController(windowController)

        if let outlineEditor = windowController.outlineEditor, let id = (sender as? NSMenuItem)?.representedObject as? String {
            if let item = outlineEditor.outline.itemForID(id) {
                outlineEditor.focusedItem = item
            }
        }

        windowController.window?.makeKeyAndOrderFront(sender)
    }

    override func makeWindowControllers() {
        addWindowController(makeWindowController())
    }

    /// A document open without a window, such as one a background Shortcuts
    /// action opened, gets one when it's opened again.
    override func showWindows() {
        if windowControllers.isEmpty {
            makeWindowControllers()
        }
        super.showWindows()
    }

    func makeWindowController() -> OutlineEditorWindowController {
        let windowController = instantiateWindowController()
        windowController.outlineEditorSerializedRestorableState = outlineEditorForSheet?.serializedRestorableState ?? editorDefaultRestorableState
        return windowController
    }

    func instantiateWindowController() -> OutlineEditorWindowController {
        assertionFailure("Subclass responsibility")
        return OutlineEditorWindowController()
    }

    override func addWindowController(_ windowController: NSWindowController) {
        if let outlineEditorWindowController = windowController as? OutlineEditorWindowController {
            // Round about Hack so that all windows assocaited with document will show "Edited" status, not just the first.
            windowForSheetHack = outlineEditorWindowController.window
        }
        super.addWindowController(windowController)
        windowForSheetHack = nil
    }

    override func restoreWindow(withIdentifier identifier: NSUserInterfaceItemIdentifier, state: NSCoder, completionHandler: @escaping @Sendable (NSWindow?, Error?) -> Void) {
        if identifier == NSUserInterfaceItemIdentifier(rawValue: "OutlineEditorWindow") {
            // Must do this manually because we can have mutliple windows with same identifier and appkit doesn't handle that case
            let outlineEditorWindowController = makeWindowController()
            addWindowController(outlineEditorWindowController)
            completionHandler(outlineEditorWindowController.window, nil)
        } else {
            super.restoreWindow(withIdentifier: identifier, state: state, completionHandler: completionHandler)
        }
    }

    // MARK: - Printing

    override func printOperation(withSettings printSettings: [NSPrintInfo.AttributeKey: Any]) throws -> NSPrintOperation {
        let accessoryController = PrintAccessoryViewController(nibName: "PrintAccessoryViewController", bundle: Bundle(for: OutlineDocument.self))

        let printInfoCopy = printInfo.copy() as! NSPrintInfo
        printInfoCopy.dictionary().addEntries(from: Dictionary(uniqueKeysWithValues: printSettings.map { ($0.key.rawValue, $0.value) }))

        let imagableBounds = printInfoCopy.imageablePageBounds
        let paperSize = printInfoCopy.paperSize

        printInfoCopy.leftMargin = imagableBounds.minX
        printInfoCopy.rightMargin = paperSize.width - imagableBounds.maxX
        printInfoCopy.topMargin = paperSize.height - imagableBounds.maxY
        printInfoCopy.bottomMargin = imagableBounds.minY
        printInfoCopy.isVerticallyCentered = false
        printInfoCopy.isHorizontallyCentered = false
        printInfoCopy.horizontalPagination = .automatic
        printInfoCopy.verticalPagination = .automatic

        let styleSheet = StyleSheet(source: accessoryController.printStyleSheetURL, scriptContext: BirchOutline.sharedContext)
        let outlineEditor = OutlineEditor(outline: outline, styleSheet: styleSheet, scriptContext: BirchOutline.sharedContext)
        outlineEditor.textStorage.attachmentURLForLink = { [weak self] link in
            self?.attachmentURL(forLink: link)
        }

        if let restorableState = outlineEditorForSheet?.restorableState {
            outlineEditor.restorableState = restorableState
        }

        let outlineEditorViewController = NSStoryboard(name: "OutlineEditorView", bundle: nil).instantiateController(withIdentifier: "Outline Editor View Controller") as! OutlineEditorViewController
        outlineEditorViewController.outlineEditor = outlineEditor
        outlineEditorViewController.styleSheet = styleSheet
        printInfoCopy.dictionary().setObject(outlineEditorViewController, forKey: "retainTheTextViewControllerUntilPrintOperationFinishes" as NSCopying)

        let outlineEditorView = outlineEditorViewController.outlineEditorView!
        outlineEditorView.setFrameSize(imagableBounds.size)

        let printOperation = NSPrintOperation(view: outlineEditorViewController.outlineEditorView, printInfo: printInfoCopy)
        let printPanel = printOperation.printPanel

        printPanel.addAccessoryController(accessoryController)
        printOperation.jobTitle = displayName
        printOperation.canSpawnSeparateThread = false
        return printOperation
    }

    // MARK: - Scripting

    @objc var textContents: String {
        get {
            guard let data = try? data(ofType: fileType ?? ""), let text = String(data: data, encoding: .utf8) else {
                return ""
            }
            return text
        }
        set(text) {
            outline.reloadSerialization(text, options: ["type": Self.contentType(forFileType: fileType)])
        }
    }

    @objc func handleEvaluateScriptCommand(_ command: NSScriptCommand) -> NSAppleEventDescriptor? {
        let evaluatedArguments = command.evaluatedArguments
        if let script = evaluatedArguments?["Script"] as? String {
            let options = evaluatedArguments?["WithOptions"] as? NSAppleEventDescriptor
            let unpackedOptions = options.map(AppleScriptValue.value)
            if let result = outlineEditorForSheet?.evaluateScript(script, withOptions: unpackedOptions) {
                return AppleScriptValue.descriptor(result)
            }
        }
        return nil
    }

    /// `automate method "items.find" with params {query: "//@today"}`: runs an
    /// automation method on this document, as the CLI and Shortcuts do.
    @objc func handleAutomateCommand(_ command: NSScriptCommand) -> Any? {
        let arguments = command.evaluatedArguments ?? [:]
        guard let method = arguments["Method"] as? String else {
            command.scriptErrorNumber = AutomationErrorCode.invalidParams
            command.scriptErrorString = "automate needs a method name"
            return nil
        }
        let params = (arguments["WithParams"] as? NSAppleEventDescriptor).map(AppleScriptValue.value) ?? arguments["WithParams"]
        command.suspendExecution()
        Task { @MainActor in
            do {
                let result = try await AutomationHost.shared.automate(method: method, params: params, document: self)
                command.resumeExecution(withResult: AppleScriptValue.descriptor(result))
            } catch {
                let failure = error as? AutomationFailure ?? AutomationFailure(code: AutomationErrorCode.internalError, message: error.localizedDescription)
                command.scriptErrorNumber = failure.code
                command.scriptErrorString = failure.message
                command.resumeExecution(withResult: nil)
            }
        }
        return nil
    }
}

extension ChangeKind {
    init?(changeKind: NSDocument.ChangeType) {
        switch changeKind {
        case .changeDone:
            self = .done
        case .changeUndone:
            self = .undone
        case .changeRedone:
            self = .redone
        case .changeCleared:
            self = .cleared
        default:
            return nil
        }
    }

    func toCocoaChangeKind() -> NSDocument.ChangeType {
        switch self {
        case .done:
            return .changeDone
        case .undone:
            return .changeUndone
        case .redone:
            return .changeRedone
        case .cleared:
            return .changeCleared
        }
    }
}
