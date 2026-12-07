//
//  OutlineEditorAppDelegate.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/4/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import BirchEditorCore
import BirchOutline

#if DIRECT
    import Paddle
    import Sparkle
#endif

let BLastRunVersion = "BLastRunVersion"
// UserDefaults is documented thread-safe; the SDK just doesn't mark it
// Sendable.
nonisolated(unsafe) let userDefaults = UserDefaults.standard

@MainActor
class OutlineEditorAppDelegate: NSObject, NSApplicationDelegate {
    @IBOutlet var newTab: NSMenuItem!
    @IBOutlet var styleSheetsMenu: NSMenu!
    @IBOutlet var pleaseRateMenuItem: NSMenuItem!
    @IBOutlet var recoverLicenseMenuItem: NSMenuItem!
    @IBOutlet var checkForUpdateMenuItem: NSMenuItem!

    var isAppStoreLicensed: Bool = false

    #if DIRECT
        var updaterController: SPUStandardUpdaterController?
        var paddle: Paddle? {
            didSet {
                paddle?.delegate = self
            }
        }

        var paddleProduct: PADProduct?
    #endif

    func applicationWillFinishLaunching(_: Notification) {
        BirchOutline.sharedContext = BirchScriptContext(scriptPath: Bundle.main.path(forResource: "bircheditor", ofType: "js"))
        Preferences.setup()
    }

    private var hasFinishedLaunching = false

    /// A background launch, such as one to run an App Intent, isn't active
    /// here and shouldn't put up a window.
    func applicationShouldOpenUntitledFile(_ sender: NSApplication) -> Bool {
        hasFinishedLaunching || NSApp.isActive
    }
        
    func applicationDidFinishLaunching(_: Notification) {
        hasFinishedLaunching = true
        appVersionSetup()
        ScriptCommands.initScriptCommands()
        ConfigurationOutlinesController.initConfigurationOutlines()

        styleSheetsSetup()
        checkForUpdatesSetup()
        licenseSetup()
        automationSetup()
    }

    func applicationWillTerminate(_: Notification) {
        AutomationServer.shared.stop()
    }

    func automationSetup() {
        // The socket's only client is the embedded CLI, which the App Store build leaves out.
        #if !APPSTORE
            // Test runs host the app; they must not take over a running TaskPaper's socket.
            guard ProcessInfo.processInfo.environment["XCTestConfigurationFilePath"] == nil else {
                return
            }
            AutomationServer.shared.start()
        #endif
    }

    func appVersionSetup() {
        let bundle = Bundle.main
        let bundleInfo = bundle.infoDictionary!
        let currentVersion = bundleInfo["CFBundleVersion"] as! String
        let lastRunVersion = userDefaults.string(forKey: BLastRunVersion)

        if currentVersion != lastRunVersion {
            LSRegisterURL(bundle.bundleURL as CFURL, true)
            userDefaults.set(currentVersion, forKey: BLastRunVersion)
        }
    }

    func checkForUpdatesSetup() {
        checkForUpdateMenuItem.isHidden = true
        #if DIRECT
            let controller = SPUStandardUpdaterController(startingUpdater: true, updaterDelegate: self, userDriverDelegate: nil)
            controller.updater.automaticallyChecksForUpdates = true
            // Besides Sparkle's daily schedule: settles `NSApp.isPreview` soon after an update.
            // Silent unless there is an update.
            controller.updater.checkForUpdatesInBackground()
            updaterController = controller
            checkForUpdateMenuItem.isHidden = false
            checkForUpdateMenuItem.action = #selector(SPUStandardUpdaterController.checkForUpdates(_:))
            checkForUpdateMenuItem.target = controller
        #endif
    }
}

#if DIRECT
    /// The feed is Info.plist's SUFeedURL. It always tags previews, so untagged
    /// items are releases; previews are offered only when Settings includes them.
    extension OutlineEditorAppDelegate: SPUUpdaterDelegate {
        func allowedChannels(for _: SPUUpdater) -> Set<String> {
            userDefaults.bool(forKey: BCheckForUpdatesIncludePreviews) ? [PreviewRelease.channel] : []
        }

        /// `NSApp.isPreview` is a default so a build stops being a preview when its release ships.
        func updater(_: SPUUpdater, didFinishLoading appcast: SUAppcast) {
            let build = Bundle.main.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? ""
            let items = appcast.items.map { (version: $0.versionString, channel: $0.channel) }
            guard let isPreview = PreviewRelease.status(ofBuild: build, in: items), isPreview != NSApp.isPreview else {
                return
            }
            userDefaults.set(isPreview, forKey: BIsPreviewRelease)
            PreviewTitlebarAccessoryViewController.updatePreviewTitlebarAccessories()
        }
    }
#endif

extension OutlineEditorAppDelegate {
    @IBAction func rateApplication(_: Any?) {
        NSWorkspace.shared.open(URL(string: "macappstore://userpub.itunes.apple.com/WebObjects/MZUserPublishing.woa/wa/addUserReview?id=1090940630")!)
    }

    @IBAction func showLicense(_: Any?) {
        let appName = ProcessInfo.processInfo.processName
        var informativeText: String?
        var paddleLicensed = false

        #if SETAPP
            informativeText = String(localized: "\(appName) is licensed through setapp.com", table: "LicenseAlerts", comment: "setapp informative text")
        #endif

        #if DIRECT
            if let activated = paddleProduct?.activated, let licenseEmail = paddleProduct?.activationEmail, let licenseCode = paddleProduct?.licenseCode, activated == true {
                paddleLicensed = true
                informativeText = String(localized: "\(appName) is licensed through Paddle.com to \(licenseEmail) with license code \(licenseCode)", table: "LicenseAlerts", comment: "paddle informative text")
            } else if !isAppStoreLicensed {
                paddle?.showLicenseActivationDialog(for: paddleProduct!, email: nil, licenseCode: nil)
                return
            }
        #endif

        if informativeText == nil {
            informativeText = String(localized: "\(appName) is licensed through the Mac App Store.", table: "LicenseAlerts", comment: "appstore informative text")
        }

        let alert = NSAlert()
        alert.messageText = String(localized: "\(appName) License", table: "LicenseAlerts", comment: "message text")
        alert.informativeText = informativeText ?? ""
        alert.addButton(withTitle: NSLocalizedString("OK", tableName: "LicenseAlerts", comment: "button"))

        #if DIRECT
            if paddleLicensed {
                alert.addButton(withTitle: NSLocalizedString("Deactivate", tableName: "LicenseAlerts", comment: "button"))
            }

            if alert.runModal() == NSApplication.ModalResponse.alertSecondButtonReturn {
                deactivatePaddleLicense(nil)
            }
        #else
            alert.runModal()
        #endif
    }

    @IBAction func showPreferences(_: Any?) {
        SettingsWindowController.shared.show()
    }
}

extension OutlineEditorAppDelegate {
    func styleSheetsSetup() {
        let fileManager = FileManager.default

        guard let url = try? fileManager.URLForApplicationsStyleSheetsDirectory(inDomain: .userDomainMask, appropriateForURL: nil, create: true) else {
            return
        }

        if StyleSheet.styleSheetsURLs.count == 0 {
            if let lightURL = Bundle.main.url(forResource: "Default", withExtension: "less") {
                _ = try? fileManager.copyItem(at: lightURL, to: url.appendingPathComponent("Default.less"))
            }
        }

        // Each bundled stylesheet is installed once, so one the user deletes stays deleted.
        var installed = Set(userDefaults.stringArray(forKey: BInstalledStyleSheets) ?? [])
        for each in Bundle.main.urls(forResourcesWithExtension: "less", subdirectory: "StyleSheets") ?? [] {
            let name = each.lastPathComponent
            if installed.insert(name).inserted {
                _ = try? fileManager.copyItem(at: each, to: url.appendingPathComponent(name))
            }
        }
        userDefaults.set(installed.sorted(), forKey: BInstalledStyleSheets)
    }

    @IBAction func updateStyleSheetAction(_ sender: Any?) {
        if let styleSheetURL = (sender as? NSMenuItem)?.representedObject as? URL, let windowController = NSApp.mainWindow?.windowController as? OutlineEditorWindowController {
            let styleSheet = BirchEditor.createStyleSheet(styleSheetURL as URL)
            windowController.styleSheet = styleSheet
            StyleSheet.makeDefault(styleSheet)
        }
    }

    @IBAction func openStyleSheetsFolder(_: Any?) {
        if let url = try? FileManager.default.URLForApplicationsStyleSheetsDirectory(inDomain: .userDomainMask, appropriateForURL: nil, create: true) {
            NSWorkspace.shared.open(url)
        }
    }

    @objc func validateMenuItem(_ menuItem: NSMenuItem) -> Bool {
        if menuItem.action == #selector(OutlineEditorAppDelegate.updateStyleSheetAction(_:)) {
            if let windowController = NSApp.mainWindow?.windowController as? OutlineEditorWindowController {
                if windowController.styleSheet?.source == (menuItem.representedObject as? URL) {
                    menuItem.state = .on
                }
                return true
            } else {
                return false
            }
        }
        return true
    }
}

extension OutlineEditorAppDelegate: NSMenuDelegate {
    func menuNeedsUpdate(_ menu: NSMenu) {
        if menu == styleSheetsMenu {
            menu.removeAllItems()

            let styleSheetURLs = StyleSheet.styleSheetsURLs
            if styleSheetURLs.count > 0 {
                for each in styleSheetURLs {
                    let path = each.path
                    let item = NSMenuItem(title: path.lastPathComponent, action: #selector(OutlineEditorAppDelegate.updateStyleSheetAction(_:)), keyEquivalent: "")
                    item.representedObject = each
                    menu.addItem(item)
                }
                menu.addItem(NSMenuItem.separator())
            }

            let title = NSLocalizedString("Open StyleSheet Folder", tableName: "StyleSheet", comment: "menu")
            menu.addItem(withTitle: title, action: #selector(OutlineEditorAppDelegate.openStyleSheetsFolder(_:)), keyEquivalent: "")
        }
    }
}

extension OutlineEditorAppDelegate {
    func licenseSetup() {
        #if SETAPP
            pleaseRateMenuItem.isHidden = true
            recoverLicenseMenuItem.isHidden = true
            return
        #else
            let fileManager = FileManager.default
            guard let applicationSupportDirectory = try? fileManager.URLForApplicationsSupportDirectory(inDomain: .userDomainMask, appropriateForURL: nil, create: true) else {
                return
            }
            let receiptsFolder = applicationSupportDirectory.appendingPathComponent("Receipts")
            let macAddress = GetMACAddress() ?? "receipt"

            _ = try? fileManager.createDirectory(atPath: receiptsFolder.path, withIntermediateDirectories: true, attributes: nil)
            let receiptDestinationURL = receiptsFolder.appendingPathComponent(macAddress)

            #if DIRECT
                let appName = ProcessInfo.processInfo.processName
                let appBundleID = Bundle.main.bundleIdentifier!

                assert(appBundleID.hasSuffix(".direct"))

                let appStoreBundleID = appBundleID.firstStringMatch("(.*)\\.direct$")!
                let appStoreReceiptPath = "~/Library/Containers/\(appStoreBundleID)/Data/Library/Application Support/\(appName)/Receipts/\(macAddress)"
                let appStoreReceiptURL = URL(fileURLWithPath: NSString(string: appStoreReceiptPath).expandingTildeInPath)

                if fileManager.fileExists(atPath: appStoreReceiptURL.path) {
                    if fileManager.fileExists(atPath: receiptDestinationURL.path) {
                        _ = try? fileManager.removeItem(at: receiptDestinationURL)
                    }
                    _ = try? fileManager.copyItem(at: appStoreReceiptURL, to: receiptDestinationURL)
                }

                var appStoreValidated = false

                if let _ = try? Data(contentsOf: receiptDestinationURL) {
                    //todo!!!
                    //let receiptValidator = AppReceiptValidator()
                    //let parameters = AppReceiptValidator.Parameters.default.with {
                    //    $0.receiptOrigin = .data(receiptData)
                    //    $0.propertyValidations = [
                    //        .string(\.bundleIdentifier, expected: appStoreBundleID),
                    //        .string(\.originalAppVersion, expected: "3.0"),
                    //    ]
                    //}
                    //let result = receiptValidator.validateReceipt(parameters: parameters)
                    //switch result {
                    //case .success:
                    //    appStoreValidated = true
                    //case .error:
                    //    appStoreValidated = false
                    //}
                    appStoreValidated = true
                }

                if appStoreValidated {
                    isAppStoreLicensed = true
                } else {
                    pleaseRateMenuItem.isHidden = true
                }

                let paddle = self.paddle!
                let paddleProduct = self.paddleProduct!

                if !paddleProduct.activated && !isAppStoreLicensed {
                    DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) {
                        paddle.showProductAccessDialog(with: paddleProduct)
                    }
                }

            #else

                checkForUpdateMenuItem.isHidden = true
                recoverLicenseMenuItem.isHidden = true

                if let receiptSourceURL = Bundle.main.appStoreReceiptURL, fileManager.fileExists(atPath: receiptSourceURL.path) {
                    if fileManager.fileExists(atPath: receiptDestinationURL.path) {
                        _ = try? fileManager.removeItem(at: receiptDestinationURL)
                    }
                    _ = try? fileManager.copyItem(at: receiptSourceURL, to: receiptDestinationURL)
                }

                //todo!!!
                //let receiptValidator = AppReceiptValidator()
                //let result = receiptValidator.validateReceipt()
                //switch result {
                //case .success:
                //    break
                //case .error:
                //    exit(173)
                //}
            #endif
        #endif
    }

    @IBAction func recoverPaddleLicense(_: Any?) {
        #if DIRECT
            paddle!.showLicenseRecovery(for: paddleProduct!, completion: nil)
        #endif
    }

    @IBAction func deactivatePaddleLicense(_: Any?) {
        #if DIRECT
            let appName = ProcessInfo.processInfo.processName
            let alert = NSAlert()
            alert.messageText = NSLocalizedString("Deactivate License?", tableName: "LicenseAlerts", comment: "message text")
            alert.informativeText = String(localized: "Deactivating this \(appName) license will remove it from this computer and make it available for use on another computer.", table: "LicenseAlerts", comment: "infromative text")
            _ = alert.addButton(withTitle: NSLocalizedString("OK", tableName: "LicenseAlerts", comment: "button"))
            _ = alert.addButton(withTitle: NSLocalizedString("Cancel", tableName: "LicenseAlerts", comment: "button"))
            if alert.runModal() == NSApplication.ModalResponse.alertFirstButtonReturn {
                // Paddle may deliver its completion off-main; hop back for UI.
                paddleProduct?.deactivate(completion: { success, error in
                    if !success, let error = error {
                        DispatchQueue.main.async {
                            MainActor.assumeIsolated {
                                _ = NSApp.presentError(error)
                            }
                        }
                    }
                })
            }
        #endif
    }

    @IBAction func emailJesse(_: Any?) {
        NSWorkspace.shared.open(URL(string: "mailto:jesse@hogbaysoftware.com")!)
    }
}

#if DIRECT
    // Paddle's ObjC protocol is unannotated (nonisolated); the
    // @preconcurrency conformance lets the main-actor-isolated delegate
    // satisfy it with runtime isolation checks in debug builds.
    extension OutlineEditorAppDelegate: @preconcurrency PaddleDelegate {
        /* public func willShowPaddle(_ uiType: PADUIType, product: PADProduct) -> PADDisplayConfiguration? {
             return nil
         }

         func didDismissPaddle(_ uiType: PADUIType, triggeredUIType: PADTriggeredUIType, product: PADProduct) {
         }

         func willShowPaddle(_ alert: PADAlert) -> Bool {
             return true
         } */

        func paddleDidError(_: Error) {
            // Swift.print(error)
        }
    }
#endif
