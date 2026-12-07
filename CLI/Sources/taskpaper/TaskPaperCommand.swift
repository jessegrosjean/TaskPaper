//
//  TaskPaperCommand.swift
//  taskpaper
//

import AppKit
import Foundation

enum CLIError: Error, CustomStringConvertible {
    case usage(String)
    case failure(AutomationFailure)
    case message(String)

    var description: String {
        switch self {
        case let .usage(message): message
        case let .failure(failure): failure.message
        case let .message(message): message
        }
    }
}

@MainActor
struct TaskPaperCommand {
    let arguments: [String]

    func run() -> Int32 {
        do {
            try execute()
            return 0
        } catch let CLIError.usage(message) {
            FileHandle.standardError.write("error: \(message)\nSee 'taskpaper help'.\n")
            return 2
        } catch let CLIError.failure(failure) {
            FileHandle.standardError.write("error: \(failure.message)\n")
            if let data = failure.data, let json = try? Output.json(data, pretty: false) {
                FileHandle.standardError.write("\(json)\n")
            }
            return 1
        } catch let failure as AutomationFailure {
            FileHandle.standardError.write("error: \(failure.message)\n")
            return 1
        } catch {
            FileHandle.standardError.write("error: \(error)\n")
            return 1
        }
    }

    private func execute() throws {
        guard let first = arguments.first else {
            print(try Help.usage(methods: try Environment.current().script.describe()))
            return
        }
        switch first {
        case "help", "-h", "--help":
            let methods = try Environment.current().script.describe()
            if arguments.count > 1 {
                print(try Help.method(named: arguments[1], in: methods))
            } else {
                print(try Help.usage(methods: methods))
            }
        case "methods":
            print(Help.methodList(try Environment.current().script.describe()))
        case "mcp":
            MCPServer(environment: try Environment.current()).run()
        case "--version":
            print(try Environment.current().appVersion)
        default:
            try call(method: first, arguments: Array(arguments.dropFirst()))
        }
    }

    private func call(method name: String, arguments: [String]) throws {
        let environment = try Environment.current()
        guard let method = try environment.script.method(named: name) else {
            throw CLIError.usage("Unknown method '\(name)'. Run 'taskpaper methods' to list them.")
        }
        var parsed = try Arguments.parse(arguments, method: method)
        if let document = parsed.params["document"] as? String {
            parsed.params["document"] = Arguments.normalizeDocument(document)
        }
        let result = try Router(environment: environment).call(method: method, params: parsed.params)
        try Output.print(result, raw: parsed.raw)
    }
}

extension FileHandle {
    func write(_ string: String) {
        write(Data(string.utf8))
    }
}
