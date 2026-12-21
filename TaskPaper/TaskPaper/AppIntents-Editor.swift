//
//  AppIntents-Editor.swift
//  TaskPaper
//

import AppIntents
import AppKit

struct OpenItemIntent: OpenIntent {
    static let title: LocalizedStringResource = "Open Item"
    static let description = IntentDescription("Shows an item in its document's window and selects it.", categoryName: "View")
    static let supportedModes: IntentModes = .foreground

    @Parameter(title: "Item")
    var target: ItemEntity

    @MainActor
    func perform() async throws -> some IntentResult {
        let document = try await IntentBridge.document(DocumentEntity(id: target.documentKey, name: "", path: nil))
        _ = try await IntentBridge.call("editor.update", ["document": target.documentKey, "select": [target.ref]])
        document.showWindows()
        NSApp.activate()
        return .result()
    }
}

struct ShowInDocumentIntent: AppIntent {
    static let title: LocalizedStringResource = "Show in TaskPaper"
    static let description = IntentDescription("Focuses a document's window on an item, like choosing a project in the sidebar, and sets its search. Leave both empty to show everything.", categoryName: "View")
    static let supportedModes: IntentModes = .foreground

    @Parameter(title: "Focus", description: "An item to focus on.")
    var focus: ItemEntity?

    @Parameter(title: "Search", description: "An item path search, such as //@today.")
    var search: String?

    @Parameter(title: "Document", description: "Used when no item is given. Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Show \(\.$focus) in TaskPaper") {
            \.$search
            \.$document
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult {
        let target = try await IntentBridge.document(focus.map { DocumentEntity(id: $0.documentKey, name: "", path: nil) } ?? document)
        var params: [String: Any] = ["document": IntentBridge.host.key(of: target), "focus": focus?.ref ?? NSNull()]
        params["filter"] = search ?? ""
        _ = try await IntentBridge.call("editor.update", params)
        target.showWindows()
        NSApp.activate()
        return .result()
    }
}

struct RunCommandIntent: AppIntent {
    static let title: LocalizedStringResource = "Run TaskPaper Command"
    static let description = IntentDescription("Runs a TaskPaper editor command on the selection, as if chosen from a menu.", categoryName: "Scripting")
    static let supportedModes: IntentModes = .foreground

    @Parameter(title: "Command", optionsProvider: CommandOptionsProvider())
    var command: String

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Run \(\.$command) in \(\.$document)")
    }

    @MainActor
    func perform() async throws -> some IntentResult {
        let target = try await IntentBridge.document(document)
        target.showWindows()
        _ = try await IntentBridge.call("command.perform", ["document": IntentBridge.host.key(of: target), "name": command])
        return .result()
    }
}

/// Commands by menu title; the value is the command name.
struct CommandOptionsProvider: DynamicOptionsProvider {
    func results() async throws -> ItemCollection<String> {
        let commands = try await Self.commands()
        return ItemCollection {
            ItemSection(items: commands.map { IntentItem($0.name, title: "\($0.title)") })
        }
    }

    @MainActor
    static func commands() async throws -> [(name: String, title: String)] {
        guard IntentBridge.host.frontmostDocument != nil else {
            return []
        }
        let response = try await IntentBridge.call("command.list", [:])
        let result = try IntentBridge.responseObject(response, method: "command.list")
        guard let commands = result["commands"] as? [[String: Any]] else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for command.list")
        }
        return try commands.map { each in
            guard let name = each["name"] as? String, !name.isEmpty, let title = each["title"] as? String else {
                throw TaskPaperIntentError(message: "TaskPaper returned an invalid command for command.list")
            }
            return (name, title.isEmpty ? name : title)
        }
    }
}

struct EvaluateScriptIntent: AppIntent {
    static let title: LocalizedStringResource = "Evaluate TaskPaper Script"
    static let description = IntentDescription("Runs a JavaScript function (editor, input) => result against a document's editor and returns the result as JSON. The changes it makes are one undo step.", categoryName: "Scripting", resultValueName: "Script Result")
    static let supportedModes: IntentModes = .foreground

    @Parameter(title: "Script", inputOptions: String.IntentInputOptions(multiline: true, smartQuotes: false, smartDashes: false))
    var script: String

    @Parameter(title: "Input", description: "JSON, or text passed as a string.")
    var input: String?

    @Parameter(title: "Document", description: "Defaults to the frontmost document.")
    var document: DocumentEntity?

    static var parameterSummary: some ParameterSummary {
        Summary("Evaluate \(\.$script) in \(\.$document)") {
            \.$input
        }
    }

    @MainActor
    func perform() async throws -> some IntentResult & ReturnsValue<String> {
        let target = try await IntentBridge.document(document)
        var params: [String: Any] = ["document": IntentBridge.host.key(of: target), "script": script]
        if let input {
            params["input"] = (try? JSONSerialization.jsonObject(with: Data(input.utf8), options: [.fragmentsAllowed])) ?? input
        }
        let response = try await IntentBridge.call("editor.evaluateScript", params)
        let result = try IntentBridge.responseObject(response, method: "editor.evaluateScript")
        guard let value = result["result"] else {
            throw TaskPaperIntentError(message: "TaskPaper returned an invalid response for editor.evaluateScript")
        }
        if let string = value as? String {
            return .result(value: string)
        }
        let data = try JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed, .sortedKeys])
        return .result(value: String(decoding: data, as: UTF8.self))
    }
}

#if QUICK_ENTRY
struct ShowQuickEntryIntent: AppIntent {
    static let title: LocalizedStringResource = "Show Quick Entry"
    static let description = IntentDescription("Shows TaskPaper's Quick Entry panel over the current app, for adding items to your inbox.", categoryName: "View")
    static let supportedModes: IntentModes = .background

    @MainActor
    func perform() async throws -> some IntentResult {
        QuickEntryController.shared.show()
        return .result()
    }
}

/// An app has one provider; add other App Shortcuts here.
struct TaskPaperAppShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: ShowQuickEntryIntent(),
            phrases: [
                "Show \(.applicationName) Quick Entry",
                "Add to \(.applicationName)",
            ],
            shortTitle: "Quick Entry",
            systemImageName: "square.and.pencil"
        )
    }
}
#endif
