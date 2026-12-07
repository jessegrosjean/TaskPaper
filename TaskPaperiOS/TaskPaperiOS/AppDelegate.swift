//
//  AppDelegate.swift
//  TaskPaperiOS
//

import BirchEditorCore
import BirchOutline
import UIKit

@main
@MainActor
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_: UIApplication, didFinishLaunchingWithOptions _: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        // Editor behavior defaults, as on macOS (see Preferences.setup there).
        UserDefaults.standard.register(defaults: [
            BUserFontSizeDefaultsKey: 17,
            BShowTaskCheckboxes: false,
            "BAutocompleteTagsAsYouType": true,
            "BAutoformatListsAsYouType": true,
            "BIncludeDateWhenTaggingDone": false,
            "BRemoveExtraTagsWhenArchivingDone": false,
            "BIncludeProjectWhenArchivingDone": false,
            "BMaintainItemPathFilterWhenHoisting": false,
            "BMaintainHoistedItemWhenFiltering": false,
        ])
        BirchOutline.sharedContext = BirchScriptContext(scriptPath: Bundle.main.path(forResource: "bircheditor", ofType: "js"))
        // The JS editor reads its preferences (list autoformatting, ...) here.
        BirchOutline.sharedContext.jsBirchPreferences.setValue(UserDefaults.standard, forProperty: "nativePreferences")
        return true
    }

    func application(_: UIApplication, configurationForConnecting connectingSceneSession: UISceneSession, options _: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let configuration = UISceneConfiguration(name: nil, sessionRole: connectingSceneSession.role)
        configuration.delegateClass = SceneDelegate.self
        return configuration
    }
}

@MainActor
final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo _: UISceneSession, options _: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else {
            return
        }
        let window = UIWindow(windowScene: windowScene)
        window.rootViewController = UINavigationController(rootViewController: OutlineEditorViewController())
        window.makeKeyAndVisible()
        self.window = window
    }
}
