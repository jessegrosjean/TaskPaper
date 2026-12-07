//
//  Preferences.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/5/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchEditorCore
import BirchOutline
import Cocoa
import JavaScriptCore

let NSProhibitMultipleTextSelectionByMouse = "NSProhibitMultipleTextSelectionByMouse"
//let NSShowAppCentricOpenPanelInsteadOfUntitledFile = "NSShowAppCentricOpenPanelInsteadOfUntitledFile"
let BHideSearchbarWhenEmpty = "BHideSearchbarWhenEmpty"
let BIncludeDateWhenTaggingDone = "BIncludeDateWhenTaggingDone"
let BRemoveExtraTagsWhenArchivingDone = "BRemoveExtraTagsWhenArchivingDone"
let BIncludeProjectWhenArchivingDone = "BIncludeProjectWhenArchivingDone"
let BSidebarFontSizeFollowsSystemPreferences = "BSidebarFontSizeFollowsSystemPreferences"
let BMaintainWindowSizeWhenTogglingSidebar = "BMaintainWindowSizeWhenTogglingSidebar"
let BMaintainItemPathFilterWhenHoisting = "BMaintainItemPathFilterWhenHoisting"
let BMaintainHoistedItemWhenFiltering = "BMaintainHoistedItemWhenFiltering"
let BAutocompleteTagsAsYouType = "BAutocompleteTagsAsYouType"
let BAutoformatListsAsYouType = "BAutoformatListsAsYouType"
let BShowPoofAnimationOnDelete = "BShowPoofAnimationOnDelete"
let BAllowDeleteBackwardToUnindentItems = "BAllowDeleteBackwardToUnindentItems"
let BCheckSpellingAsYouType = "BCheckSpellingAsYouType"
let BCheckGrammarWithSpelling = "BCheckGrammarWithSpelling"
let BCorrectSpellingAutomatically = "BCorrectSpellingAutomatically"
let BRemindersAlwaysUseDefaultList = "BRemindersAlwaysUseDefaultList"
let BRemindersAllowsImportOfCompletedItems = "BRemindersAllowsImportOfCompletedItems"
let BRemindersSuppressImportRemindersAlert = "BRemindersSuppressImportRemindersAlert"
let BSmartCopyPaste = "BSmartCopyPaste"
let BSmartQuotes = "BSmartQuotes"
let BSmartDashes = "BSmartDashes"
let BDataDetectors = "BDataDetectors"
let BTextReplacement = "BTextReplacement"

// Observable with key-path KVO; each property name is its defaults key.
extension UserDefaults {
    @objc dynamic var BUserFontSizeDefaultsKey: Double { double(forKey: "BUserFontSizeDefaultsKey") }
    @objc dynamic var BShowTaskCheckboxes: Bool { bool(forKey: "BShowTaskCheckboxes") }
    @objc dynamic var BShowAttachmentPreviews: Bool { bool(forKey: "BShowAttachmentPreviews") }
    @objc dynamic var BCheckSpellingAsYouType: Bool { bool(forKey: "BCheckSpellingAsYouType") }
    @objc dynamic var BCheckGrammarWithSpelling: Bool { bool(forKey: "BCheckGrammarWithSpelling") }
    @objc dynamic var BCorrectSpellingAutomatically: Bool { bool(forKey: "BCorrectSpellingAutomatically") }
    @objc dynamic var BSmartCopyPaste: Bool { bool(forKey: "BSmartCopyPaste") }
    @objc dynamic var BSmartQuotes: Bool { bool(forKey: "BSmartQuotes") }
    @objc dynamic var BSmartDashes: Bool { bool(forKey: "BSmartDashes") }
    @objc dynamic var BDataDetectors: Bool { bool(forKey: "BDataDetectors") }
    @objc dynamic var BTextReplacement: Bool { bool(forKey: "BTextReplacement") }
}
let BShowWelcomeText = "BShowWelcomeText"
let BShowPreviewBadge = "ShowPreviewBadge"
/// Direct builds: whether this build is a preview, as the update feed last said (`NSApp.isPreview`).
let BIsPreviewRelease = "BIsPreviewRelease"
/// Direct builds: whether updates include the feed's `preview` channel.
let BCheckForUpdatesIncludePreviews = "BCheckForUpdatesIncludePreviews"

@MainActor
enum Preferences {
    /// Registers defaults and hands them to the JS layer.
    static func setup() {
        userDefaults.register(defaults: [
            BShowPreviewBadge: true,
            // Lowered on the update feed's evidence: mislabeling a preview costs more.
            BIsPreviewRelease: true,
            BCheckForUpdatesIncludePreviews: false,
            NSProhibitMultipleTextSelectionByMouse: true,
            //NSShowAppCentricOpenPanelInsteadOfUntitledFile: false, why is this the default
            BIncludeDateWhenTaggingDone: false,
            BRemoveExtraTagsWhenArchivingDone: false,
            BIncludeProjectWhenArchivingDone: false,
            BShowTaskCheckboxes: false,
            BShowAttachmentPreviews: true,
            BSidebarFontSizeFollowsSystemPreferences: false,
            BUserFontSizeDefaultsKey: BUserFontDefaultSize,
            BMaintainWindowSizeWhenTogglingSidebar: false,
            BMaintainItemPathFilterWhenHoisting: false,
            BMaintainHoistedItemWhenFiltering: false,
            BHideSearchbarWhenEmpty: true,
            BAutocompleteTagsAsYouType: true,
            BAutoformatListsAsYouType: true,
            BShowPoofAnimationOnDelete: true,
            BAllowDeleteBackwardToUnindentItems: true,
            BCheckSpellingAsYouType: false,
            BCheckGrammarWithSpelling: false,
            BCorrectSpellingAutomatically: true,
            BRemindersAlwaysUseDefaultList: false,
            BRemindersAllowsImportOfCompletedItems: false,
            BSmartCopyPaste: true,
            BSmartQuotes: false,
            BSmartDashes: false,
            BDataDetectors: true,
            BTextReplacement: true,
            BShowWelcomeText: true,
        ])
        BirchOutline.sharedContext.jsBirchPreferences.setValue(userDefaults, forProperty: "nativePreferences")
    }
}

@MainActor
enum ScriptsFolder {
    /// The sandbox only runs scripts the user has granted, so the folder opens
    /// through an open panel.
    static func open() {
        if let directoryURL = try? FileManager.default.url(for: .applicationScriptsDirectory, in: .userDomainMask, appropriateFor: nil, create: true) {
            let openPanel = NSOpenPanel()
            let appName = ProcessInfo.processInfo.processName
            openPanel.directoryURL = directoryURL
            openPanel.canChooseDirectories = true
            openPanel.canChooseFiles = false
            openPanel.prompt = NSLocalizedString("Select Script Folder", tableName: "ScriptFolderPanel", comment: "button")
            openPanel.message = NSLocalizedString("Please choose \"\(openPanel.prompt!)\" to give \(appName) permission to run enclosed scripts.", tableName: "ScriptFolderPanel", comment: "message")
            openPanel.begin(completionHandler: { result in
                if result == NSApplication.ModalResponse.OK {
                    NSWorkspace.shared.open(directoryURL)
                }
            })
        }
    }
}
