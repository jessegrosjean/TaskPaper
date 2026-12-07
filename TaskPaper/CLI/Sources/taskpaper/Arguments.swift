//
//  Arguments.swift
//  taskpaper
//
//  Parses `--name value` options using the method's params schema, so every
//  automation method gets a command without per-method code.
//

import Foundation

struct Arguments {
    var params: [String: Any] = [:]
    var raw = false

    static func parse(_ arguments: [String], method: [String: Any]) throws -> Arguments {
        let name = method["name"] as? String ?? ""
        let schema = method["params"] as? [String: Any] ?? [:]
        let properties = schema["properties"] as? [String: [String: Any]] ?? [:]
        var parsed = Arguments()
        var index = 0

        func nextValue(for option: String) throws -> String {
            index += 1
            guard index < arguments.count else {
                throw CLIError.usage("--\(option) needs a value")
            }
            return arguments[index]
        }

        while index < arguments.count {
            let argument = arguments[index]
            guard argument.hasPrefix("--"), argument.count > 2 else {
                throw CLIError.usage("Unexpected argument '\(argument)'. Options look like --name value; see 'taskpaper help \(name)'.")
            }
            var option = String(argument.dropFirst(2))
            var inlineValue: String?
            if let equals = option.firstIndex(of: "=") {
                inlineValue = String(option[option.index(after: equals)...])
                option = String(option[..<equals])
            }

            switch option {
            case "raw":
                parsed.raw = true
            case "params":
                let text = try inlineValue ?? nextValue(for: option)
                let data = text == "-" ? FileHandle.standardInput.readDataToEndOfFile() : Data(text.utf8)
                guard let object = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] else {
                    throw CLIError.usage("--params must be a JSON object")
                }
                parsed.params.merge(object) { _, new in new }
            default:
                guard let property = properties[option] else {
                    throw CLIError.usage("\(name) has no option --\(option); see 'taskpaper help \(name)'.")
                }
                let type = property["type"] as? String
                if type == "boolean", inlineValue == nil, index + 1 >= arguments.count || arguments[index + 1].hasPrefix("--") {
                    parsed.params[option] = true
                } else {
                    let text = try inlineValue ?? nextValue(for: option)
                    try parsed.add(option, text: text, schema: property)
                }
            }
            index += 1
        }
        return parsed
    }

    private mutating func add(_ option: String, text: String, schema: [String: Any]) throws {
        switch schema["type"] as? String {
        case "array":
            var array = params[option] as? [Any] ?? []
            if text.hasPrefix("["), let values = Self.json(text) as? [Any] {
                array.append(contentsOf: values)
            } else {
                array.append(try Self.value(text, schema: schema["items"] as? [String: Any] ?? [:], option: option))
            }
            params[option] = array
        case "object":
            var object = params[option] as? [String: Any] ?? [:]
            if text.hasPrefix("{"), let values = Self.json(text) as? [String: Any] {
                object.merge(values) { _, new in new }
            } else if let equals = text.firstIndex(of: "=") {
                object[String(text[..<equals])] = String(text[text.index(after: equals)...])
            } else {
                object[text] = ""
            }
            params[option] = object
        default:
            params[option] = try Self.value(text, schema: schema, option: option)
        }
    }

    /// Converts option text to the JSON value the schema expects.
    static func value(_ text: String, schema: [String: Any], option: String) throws -> Any {
        let types = typesAllowed(by: schema)
        if types.isEmpty {
            return json(text) ?? text
        }
        if types.contains("null") && text == "null" {
            return NSNull()
        }
        if types.contains("boolean") && (text == "true" || text == "false") {
            return text == "true"
        }
        if types.contains("integer") || types.contains("number") {
            if let number = Int(text) {
                return number
            }
            if types.contains("number"), let number = Double(text) {
                return number
            }
            if !types.contains("string") {
                throw CLIError.usage("--\(option) must be a number")
            }
        }
        if types.contains("object") && text.hasPrefix("{"), let object = json(text) {
            return object
        }
        if types.contains("string") {
            return text
        }
        throw CLIError.usage("--\(option) can't be '\(text)'")
    }

    private static func typesAllowed(by schema: [String: Any]) -> Set<String> {
        var types = Set<String>()
        if let type = schema["type"] as? String {
            types.insert(type)
        }
        for each in schema["anyOf"] as? [[String: Any]] ?? [] {
            types.formUnion(typesAllowed(by: each))
        }
        return types
    }

    private static func json(_ text: String) -> Any? {
        try? JSONSerialization.jsonObject(with: Data(text.utf8), options: [.fragmentsAllowed])
    }

    /// Paths become absolute (the app has a different working directory);
    /// anything that isn't an existing file or path-like is a document id.
    static func normalizeDocument(_ document: String) -> String {
        let expanded = (document as NSString).expandingTildeInPath
        if expanded.contains("/") || FileManager.default.fileExists(atPath: expanded) {
            return URL(fileURLWithPath: expanded).standardizedFileURL.path
        }
        return document
    }
}
