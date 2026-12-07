//
//  TaskPaperAppDelegate.swift
//  TaskPaper
//
//  Created by Jesse Grosjean on 6/10/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchOutline
import Cocoa

#if DIRECT
    import Paddle
    import Sparkle
#endif

@main
class TaskPaperAppDelegate: OutlineEditorAppDelegate {
    override func applicationWillFinishLaunching(_ notification: Notification) {
        super.applicationWillFinishLaunching(notification)
        BirchOutline.sharedContext.jsTaskPaperPluginInitFunction.call(withArguments: [])
        #if APPSTORE
            // The App Store build can't ship the unsandboxed CLI.
            if let appMenu = NSApp.mainMenu?.items.first?.submenu,
               let item = appMenu.items.first(where: { $0.action == NSSelectorFromString("installCommandLineTool:") }) {
                appMenu.removeItem(item)
            }
        #endif
    }

    override func applicationDidFinishLaunching(_ aNotification: Notification) {
        _ = NSLocalizedString("Inbox", tableName: "OutlineText", comment: "project name")
        _ = NSLocalizedString("Archive", tableName: "OutlineText", comment: "project name")

        _ = NSLocalizedString("start", tableName: "OutlineText", comment: "tag name")
        _ = NSLocalizedString("today", tableName: "OutlineText", comment: "tag name")
        _ = NSLocalizedString("done", tableName: "OutlineText", comment: "tag name")
        _ = NSLocalizedString("due", tableName: "OutlineText", comment: "tag name")
        _ = NSLocalizedString("priority", tableName: "OutlineText", comment: "tag name")

        #if APPSTORE
        AppReview.requestIf(launches: 7, days: 7)
        #endif

        #if SETAPP
            SetappManager.shared.showReleaseNotesWindowIfNeeded()
        #endif

        #if DIRECT
            let productID = "501879"
            let defaultProductConfig = PADProductConfiguration()
            defaultProductConfig.productName = "TaskPaper"
            defaultProductConfig.vendorName = "Hog Bay Software"
            paddle = Paddle.sharedInstance(withVendorID: "366", apiKey: "a414f98bbd019d419bd6ad0272009340", productID: productID, configuration: defaultProductConfig, delegate: self)
            paddleProduct = PADProduct(productID: productID, productType: PADProductType.sdkProduct, configuration: defaultProductConfig)
        #endif

        super.applicationDidFinishLaunching(aNotification)
        #if QUICK_ENTRY
            QuickEntryController.shared.setup()
        #endif
    }

    @IBAction func openUsersGuide(_: Any?) {
        NSWorkspace.shared.open(URL(string: "https://www.hogbaysoftware.com/taskpaper/guide/")!)
    }

    @IBAction func openFAQs(_: Any?) {
        NSWorkspace.shared.open(URL(string: "https://support.hogbaysoftware.com/t/taskpaper-frequently-asked-questions/949")!)
    }

    @IBAction func openScreencastTutorials(_: Any?) {
        NSWorkspace.shared.open(URL(string: "https://medium.com/hog-bay-software/tagged/tutorial")!)
    }

    @IBAction func openReleaseNotes(_: Any?) {
        NSWorkspace.shared.open(URL(string: "https://www.hogbaysoftware.com/taskpaper/releases/")!)
    }

    @IBAction func openSupportForums(_: Any?) {
        NSWorkspace.shared.open(URL(string: "https://support.hogbaysoftware.com/c/taskpaper")!)
    }
}

#if !APPSTORE
extension TaskPaperAppDelegate {
    /// Shows the command that links the embedded `taskpaper` tool into
    /// /usr/local/bin. The link points into this app, so it stays current
    /// across updates; moving the app breaks it.
    @IBAction func installCommandLineTool(_: Any?) {
        let source = Bundle.main.bundleURL.appendingPathComponent("Contents/Helpers/taskpaper").path
        let target = "/usr/local/bin/taskpaper"
        let alert = NSAlert()

        if (try? FileManager.default.destinationOfSymbolicLink(atPath: target)) == source {
            alert.messageText = NSLocalizedString("The taskpaper command-line tool is installed", tableName: "CommandLineTool", comment: "alert title")
            alert.informativeText = String(localized: "\(target) links to this copy of TaskPaper. Run “taskpaper help” in Terminal to get started.", table: "CommandLineTool", comment: "informative text; the argument is the install path")
            alert.addButton(withTitle: NSLocalizedString("OK", tableName: "CommandLineTool", comment: "button"))
            alert.runModal()
            return
        }

        let command = "sudo mkdir -p /usr/local/bin && sudo ln -sf \"\(source)\" \(target)"
        alert.messageText = NSLocalizedString("Install the taskpaper command-line tool", tableName: "CommandLineTool", comment: "alert title")
        alert.informativeText = String(localized: "Use taskpaper to search and change TaskPaper documents from Terminal and scripts, and “taskpaper mcp” to let AI assistants work with them.\n\nTo install it, run this command in Terminal:\n\n\(command)\n\nThe command links to this copy of TaskPaper. If you move TaskPaper, run it again.", table: "CommandLineTool", comment: "informative text; the argument is a shell command")
        alert.addButton(withTitle: NSLocalizedString("Copy Install Command", tableName: "CommandLineTool", comment: "button"))
        alert.addButton(withTitle: NSLocalizedString("Close", tableName: "CommandLineTool", comment: "button"))
        if alert.runModal() == .alertFirstButtonReturn {
            NSPasteboard.general.clearContents()
            NSPasteboard.general.setString(command, forType: .string)
        }
    }
}
#endif
