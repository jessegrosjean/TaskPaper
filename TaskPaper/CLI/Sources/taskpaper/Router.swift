//
//  Router.swift
//  taskpaper
//

import AppKit
import Foundation

/// Decides where a call runs:
/// - methods that need the app (host and editor methods, a document id, or
///   the frontmost document) go to the app;
/// - a document path goes to the app when it has that file open, and
///   otherwise runs in-process on the file, so ids and undo stay consistent
///   with what the app shows;
/// - global methods (itemPath.check) run in-process.
///
/// Files are opened in the app through Launch Services, never by sending
/// the app a path: the App Store build is sandboxed and can only open files
/// handed to it that way.
@MainActor
struct Router {
    let environment: Environment

    func call(method: [String: Any], params: [String: Any]) throws -> Any {
        let name = method["name"] as? String ?? ""
        let scope = method["scope"] as? String ?? "outline"
        let path = (params["document"] as? String).flatMap { $0.hasPrefix("/") ? $0 : nil }
        let isHostMethod = AutomationProtocol.isHostMethod(name)

        if name == "automation.describe" {
            return ["methods": try environment.script.describe()]
        }
        if scope == "global" && !isHostMethod {
            return try environment.script.dispatch(name, params: params, outline: nil)
        }
        if name == "document.open" {
            guard let path = params["path"] as? String else {
                throw CLIError.usage("document.open needs --path")
            }
            return try openInApp(path: Arguments.normalizeDocument(path))
        }

        if isHostMethod || scope == "editor" {
            let client = try appClient()
            if let path, try !client.hasOpenDocument(atPath: path) {
                guard scope == "editor" else {
                    throw CLIError.failure(AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "\(path) isn't open in TaskPaper"))
                }
                _ = try openInApp(path: path)
            }
            return try client.call(method: name, params: params)
        }

        guard let path else {
            // A document id, or the frontmost document.
            return try appClient().call(method: name, params: params)
        }
        if let client = try? AutomationClient(bundleIdentifier: environment.bundleIdentifier), try client.hasOpenDocument(atPath: path) {
            return try client.call(method: name, params: params)
        }
        return try FileSession(url: URL(fileURLWithPath: path), script: environment.script, preferences: environment.preferences).call(method: method, params: params)
    }

    private var appName: String {
        environment.appURL.deletingPathExtension().lastPathComponent
    }

    private func appClient() throws -> AutomationClient {
        do {
            return try AutomationClient(bundleIdentifier: environment.bundleIdentifier)
        } catch {
            throw CLIError.message("\(appName) isn't running. Open it, or target a closed file with --document <path>.")
        }
    }

    /// Opens the file in the app, launching it if needed, and returns the
    /// document's info once the app reports it open.
    private func openInApp(path: String) throws -> Any {
        guard FileManager.default.fileExists(atPath: path) else {
            throw CLIError.failure(AutomationFailure(code: AutomationErrorCode.documentNotFound, message: "No file at \(path)"))
        }
        if let error = launchApp(opening: path) {
            throw CLIError.message("Couldn't open \(path) in \(appName): \(error.localizedDescription)")
        }
        let deadline = Date().addingTimeInterval(15)
        while Date() < deadline {
            if let client = try? AutomationClient(bundleIdentifier: environment.bundleIdentifier),
               let document = try client.openDocument(atPath: path)
            {
                return document
            }
            Thread.sleep(forTimeInterval: 0.2)
        }
        throw CLIError.message("Timed out waiting for \(appName) to open \(path)")
    }

    private func launchApp(opening path: String) -> Error? {
        let configuration = NSWorkspace.OpenConfiguration()
        configuration.activates = false
        let done = DispatchSemaphore(value: 0)
        nonisolated(unsafe) var openError: Error?
        NSWorkspace.shared.open([URL(fileURLWithPath: path)], withApplicationAt: environment.appURL, configuration: configuration) { _, error in
            openError = error
            done.signal()
        }
        done.wait()
        return openError
    }
}

extension AutomationClient {
    /// The app's info for the open document at path, or nil.
    func openDocument(atPath path: String) throws -> [String: Any]? {
        let result = try call(method: "document.list", params: [:]) as? [String: Any]
        let documents = result?["documents"] as? [[String: Any]] ?? []
        let target = URL(fileURLWithPath: path).resolvingSymlinksInPath().path
        return documents.first { ($0["path"] as? String).map { URL(fileURLWithPath: $0).resolvingSymlinksInPath().path } == target }
    }

    func hasOpenDocument(atPath path: String) throws -> Bool {
        try openDocument(atPath: path) != nil
    }
}
