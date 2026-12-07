//
//  SettingsView.swift
//  BirchEditor
//

import BirchEditorCore
import SwiftUI

/// The Settings window's one pane. Each toggle writes its defaults key, so
/// key-path observers (such as BShowTaskCheckboxes') see the change. Defaults
/// match `Preferences.setup()`'s registered values.
struct SettingsView: View {
    @AppStorage(BMaintainHoistedItemWhenFiltering) private var maintainHoistedItemWhenFiltering = false
    @AppStorage(BMaintainItemPathFilterWhenHoisting) private var maintainItemPathFilterWhenHoisting = false
    @AppStorage(BMaintainWindowSizeWhenTogglingSidebar) private var maintainWindowSizeWhenTogglingSidebar = false
    @AppStorage(BSidebarFontSizeFollowsSystemPreferences) private var sidebarFontSizeFollowsSystemPreferences = false
    @AppStorage(BHideSearchbarWhenEmpty) private var hideSearchbarWhenEmpty = true
    @AppStorage(BShowWelcomeText) private var showWelcomeText = true
    @AppStorage(BAllowDeleteBackwardToUnindentItems) private var allowDeleteBackwardToUnindentItems = true
    @AppStorage(BAutocompleteTagsAsYouType) private var autocompleteTagsAsYouType = true
    @AppStorage(BAutoformatListsAsYouType) private var autoformatListsAsYouType = true
    @AppStorage(BShowPoofAnimationOnDelete) private var showPoofAnimationOnDelete = true
    @AppStorage(BShowTaskCheckboxes) private var showTaskCheckboxes = false
    @AppStorage(BShowAttachmentPreviews) private var showAttachmentPreviews = true
    @AppStorage(BIncludeDateWhenTaggingDone) private var includeDateWhenTaggingDone = false
    @AppStorage(BIncludeProjectWhenArchivingDone) private var includeProjectWhenArchivingDone = false
    @AppStorage(BRemoveExtraTagsWhenArchivingDone) private var removeExtraTagsWhenArchivingDone = false
    @AppStorage(BRemindersAllowsImportOfCompletedItems) private var remindersAllowsImportOfCompletedItems = false
    @AppStorage(BRemindersAlwaysUseDefaultList) private var remindersAlwaysUseDefaultList = false
    #if DIRECT
        @AppStorage(BCheckForUpdatesIncludePreviews) private var checkForUpdatesIncludePreviews = false
    #endif

    var body: some View {
        SettingsGrid {
            SettingsRow("Sidebar") {
                Toggle("Maintain project when selecting search", isOn: $maintainHoistedItemWhenFiltering)
                Toggle("Maintain search when selecting project", isOn: $maintainItemPathFilterWhenHoisting)
                Toggle("Maintain window size when Showing/Hiding sidebar", isOn: $maintainWindowSizeWhenTogglingSidebar)
                Toggle("Follow System Preferences > General > Sidebar icon size", isOn: $sidebarFontSizeFollowsSystemPreferences)
                SettingsCaption("Requires TaskPaper restart", indented: true)
            }

            SettingsRow("Searchbar") {
                Toggle("Hide searchbar when there is no search", isOn: $hideSearchbarWhenEmpty)
            }

            SettingsRow("Editor") {
                Toggle("Show Welcome text in new documents", isOn: $showWelcomeText)
                Toggle("Show attachment previews", isOn: $showAttachmentPreviews)
                Toggle("Allow delete backward to un-indent items", isOn: $allowDeleteBackwardToUnindentItems)
                Toggle("Auto-complete tags as you type", isOn: $autocompleteTagsAsYouType)
                Toggle("Auto-format task lists as you type", isOn: $autoformatListsAsYouType)
                Toggle("Show \"Poof\" animation on Item > Delete Items", isOn: $showPoofAnimationOnDelete)
            }

            SettingsRow("Tasks") {
                Toggle("Show tasks as checkboxes", isOn: $showTaskCheckboxes)
                Toggle("Include date when tagging task with @done", isOn: $includeDateWhenTaggingDone)
                Toggle("Add @project tag when archiving @done tasks", isOn: $includeProjectWhenArchivingDone)
                Toggle("Remove extra tags when archiving @done tasks", isOn: $removeExtraTagsWhenArchivingDone)
            }

            SettingsRow("Reminders") {
                Toggle("Allow import of completed items", isOn: $remindersAllowsImportOfCompletedItems)
                Toggle("Always use Reminders.app > Default List", isOn: $remindersAlwaysUseDefaultList)
            }

            #if QUICK_ENTRY
                QuickEntrySettingsRow()
            #endif

            // The App Store and Setapp update the app themselves.
            #if DIRECT
                SettingsRow("Updates") {
                    Toggle("Include preview releases in updates", isOn: $checkForUpdatesIncludePreviews)
                }
            #endif

            SettingsRow("Scripts") {
                Button("Open Scripts Folder") {
                    ScriptsFolder.open()
                }
                SettingsCaption("Scripts placed in this folder are available through the Palettes > Commands palette. Learn more in User's Guide.")
            }
        }
    }
}
