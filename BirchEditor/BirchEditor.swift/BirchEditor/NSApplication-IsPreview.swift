//
//  NSApplication-IsPreview.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/19/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import Cocoa

extension NSApplication {
    /// Whether this build is a preview, as the update feed last said. Version
    /// strings never say "Preview": Sparkle, Finder and installers compare them.
    /// App Store and Setapp builds have no updater to lower it, so are never previews.
    var isPreview: Bool {
        #if DIRECT
            userDefaults.bool(forKey: BIsPreviewRelease)
        #else
            false
        #endif
    }
}

enum PreviewRelease {
    /// The update feed's channel for previews.
    static let channel = "preview"

    /// `true` raise the flag, `false` lower it, `nil` say nothing.
    /// The feed always tags previews, so an untagged entry is a release.
    /// Missing build with an older entry present: a pulled preview. Missing with nothing older: no evidence.
    static func status(ofBuild build: String, in items: [(version: String, channel: String?)]) -> Bool? {
        let buildNumber = Int(build) ?? 0
        var foundOlder = false

        for item in items {
            if item.version == build {
                return item.channel == channel
            } else if (Int(item.version) ?? 0) < buildNumber {
                foundOlder = true
            }
        }

        return foundOlder ? true : nil
    }
}
