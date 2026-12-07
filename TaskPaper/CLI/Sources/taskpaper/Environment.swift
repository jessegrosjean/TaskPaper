//
//  Environment.swift
//  taskpaper
//

import Foundation

/// The TaskPaper app this CLI is embedded in, found from the executable's
/// real path (`TaskPaper.app/Contents/Helpers/taskpaper`), so a symlink on
/// PATH still finds its app.
@MainActor
final class Environment {
    private static var cached: Environment?

    let appURL: URL
    let bundleIdentifier: String
    let appVersion: String
    private let bundleScriptURL: URL
    private var loadedScript: AutomationScript?

    static func current() throws -> Environment {
        if let cached {
            return cached
        }
        let environment = try Environment()
        cached = environment
        return environment
    }

    private init() throws {
        let executable = (Bundle.main.executableURL ?? URL(fileURLWithPath: CommandLine.arguments[0])).resolvingSymlinksInPath()
        var url = executable.deletingLastPathComponent()
        while url.path != "/" && url.pathExtension != "app" {
            url = url.deletingLastPathComponent()
        }
        guard url.pathExtension == "app", let app = Bundle(url: url), let identifier = app.bundleIdentifier else {
            throw CLIError.message("taskpaper must run from inside TaskPaper.app (Contents/Helpers/taskpaper); found at \(executable.path)")
        }
        guard let script = app.url(forResource: "bircheditor", withExtension: "js") else {
            throw CLIError.message("\(url.lastPathComponent) has no bircheditor.js")
        }
        appURL = url
        bundleIdentifier = identifier
        appVersion = "\(app.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "?") (\(app.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? "?"))"
        bundleScriptURL = script
    }

    /// The app's automation preferences. A sandboxed app keeps its
    /// preferences in its container, which UserDefaults can't read from here.
    var preferences: [String: Bool] {
        let home = AutomationProtocol.userHomeDirectory as NSString
        let containerPlist = home.appendingPathComponent("Library/Containers/\(bundleIdentifier)/Data/Library/Preferences/\(bundleIdentifier).plist")
        let values: [String: Any]
        if let plist = NSDictionary(contentsOfFile: containerPlist) as? [String: Any] {
            values = plist
        } else {
            values = UserDefaults(suiteName: bundleIdentifier)?.dictionaryRepresentation() ?? [:]
        }
        return AutomationProtocol.preferenceKeys.mapValues { values[$0] as? Bool ?? false }
    }

    var script: AutomationScript {
        get throws {
            if let loadedScript {
                return loadedScript
            }
            let script = try AutomationScript(bundleURL: bundleScriptURL)
            loadedScript = script
            return script
        }
    }
}
