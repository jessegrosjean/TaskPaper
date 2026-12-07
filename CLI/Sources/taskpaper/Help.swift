//
//  Help.swift
//  taskpaper
//

import Foundation

/// Help text generated from the methods' schemas.
enum Help {
    static func usage(methods: [[String: Any]]) throws -> String {
        """
        Usage: taskpaper <method> [--option value ...] [--document <path|id>] [--params <json|->] [--raw]
               taskpaper methods          List methods
               taskpaper help <method>    Describe a method's options
               taskpaper mcp              Run an MCP server on stdin/stdout

        Calls go to TaskPaper when it has the document open, or when the method
        needs the app (marked "app"). Otherwise they run directly on the file.
        Results print as JSON. Item paths: 'taskpaper itemPath.check'.

        Examples:
          taskpaper items.find --document ~/todo.taskpaper --query '//@today'
          taskpaper items.create --document ~/todo.taskpaper --parent /Inbox --text '- call bob @due(friday)'
          taskpaper items.update --document ~/todo.taskpaper --query '//@today' --done true
          taskpaper outline.getText --document ~/todo.taskpaper --raw
          taskpaper editor.get

        \(methodList(methods))
        """
    }

    static func methodList(_ methods: [[String: Any]]) -> String {
        let names = methods.compactMap { $0["name"] as? String }
        let width = (names.map(\.count).max() ?? 0) + 2
        return methods.map { method in
            let name = method["name"] as? String ?? ""
            let padded = name.padding(toLength: width, withPad: " ", startingAt: 0)
            return "  \(padded)\(needsApp(method) ? "app  " : "     ")\(firstSentence(method["description"] as? String ?? ""))"
        }.joined(separator: "\n")
    }

    static func method(named name: String, in methods: [[String: Any]]) throws -> String {
        guard let method = methods.first(where: { $0["name"] as? String == name }) else {
            throw CLIError.usage("Unknown method '\(name)'")
        }
        let schema = method["params"] as? [String: Any] ?? [:]
        let properties = schema["properties"] as? [String: [String: Any]] ?? [:]
        let required = Set(schema["required"] as? [String] ?? [])
        var lines = ["taskpaper \(name)\(needsApp(method) ? "  (needs the app)" : "")", "", method["description"] as? String ?? ""]
        if !properties.isEmpty {
            lines += ["", "Options:"]
            for key in properties.keys.sorted(by: { optionOrder($0, $1, required) }) {
                let property = properties[key]!
                let flag = "--\(key) <\(typeName(property))>\(required.contains(key) ? " (required)" : "")"
                lines.append("  \(flag)")
                if let description = property["description"] as? String {
                    lines.append("      \(description)")
                }
            }
        }
        lines += ["", "Common: --params <json|-> sets options from JSON; --raw prints a text result without JSON quoting."]
        return lines.joined(separator: "\n")
    }

    private static func needsApp(_ method: [String: Any]) -> Bool {
        let name = method["name"] as? String ?? ""
        return method["scope"] as? String == "editor" || (AutomationProtocol.isHostMethod(name) && name != "automation.describe")
    }

    private static func optionOrder(_ a: String, _ b: String, _ required: Set<String>) -> Bool {
        if required.contains(a) != required.contains(b) {
            return required.contains(a)
        }
        if (a == "document") != (b == "document") {
            return b == "document"
        }
        return a < b
    }

    private static func typeName(_ schema: [String: Any]) -> String {
        if let values = schema["enum"] as? [Any] {
            return values.map { "\($0)" }.joined(separator: "|")
        }
        if let anyOf = schema["anyOf"] as? [[String: Any]] {
            if schema["description"] as? String != nil, anyOf.contains(where: { $0["type"] as? String == "object" && ($0["properties"] as? [String: Any])?["path"] != nil }) {
                return "item"
            }
            return anyOf.map(typeName).joined(separator: "|")
        }
        switch schema["type"] as? String {
        case "array":
            return "\(typeName(schema["items"] as? [String: Any] ?? [:])), repeatable"
        case "object":
            return "name=value, repeatable"
        case let type?:
            return type
        default:
            return "json"
        }
    }

    private static func firstSentence(_ text: String) -> String {
        if let end = text.range(of: ". ") {
            return String(text[..<end.lowerBound]) + "."
        }
        return text
    }
}

enum Output {
    static func json(_ value: Any, pretty: Bool) throws -> String {
        var options: JSONSerialization.WritingOptions = [.fragmentsAllowed, .sortedKeys, .withoutEscapingSlashes]
        if pretty {
            options.insert(.prettyPrinted)
        }
        return String(decoding: try JSONSerialization.data(withJSONObject: value, options: options), as: UTF8.self)
    }

    /// With raw, a string result, or an object with one string value (such
    /// as outline.getText's `text`), prints as plain text.
    static func print(_ value: Any, raw: Bool) throws {
        if raw {
            if let string = value as? String {
                Swift.print(string)
                return
            }
            if let object = value as? [String: Any], object.count == 1, let string = object.values.first as? String {
                Swift.print(string)
                return
            }
        }
        if let object = value as? [String: Any], object.isEmpty {
            Swift.print("{}")
            return
        }
        Swift.print(try json(value, pretty: true))
    }
}
