//
//  PreferencesStore.swift
//  BirchEditorCore
//

import BirchOutline
import Foundation
import JavaScriptCore

/// What the JS layer's `Birch.preferences.nativePreferences` calls. Each app
/// hands it `UserDefaults.standard`.
@objc protocol PreferencesStoreType: JSExport {
    func getPreference(_ key: String) -> Any?
    func storePreference(_ key: String, _ value: JSValue?)
}

extension UserDefaults: @retroactive JSExport, PreferencesStoreType {
    func getPreference(_ key: String) -> Any? {
        return object(forKey: key)
    }

    func storePreference(_ key: String, _ value: JSValue?) {
        set(value?.selfOrNil()?.toObject(), forKey: key)
    }
}
