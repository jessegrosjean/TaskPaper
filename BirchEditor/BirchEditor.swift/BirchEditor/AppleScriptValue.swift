//
//  AppleScriptValue.swift
//  BirchEditor
//

import Foundation

/// Converts between AppleScript values and JSON-style values (String, numbers,
/// Bool, Date, file URL, arrays, string-keyed dictionaries, NSNull).
enum AppleScriptValue {
    /// Record keys that AppleScript compiles to codes inside a `tell
    /// application "TaskPaper"` block because TaskPaper's dictionary defines
    /// the term. Other keys arrive as user-defined (usrf) string keys.
    static let recordKeyNames: [FourCharCode: String] = [
        code("pnam"): "name",
        code("ctxt"): "text",
        code("cobj"): "items",
        code("type"): "type",
        code("docu"): "document",
        code("ID  "): "id",
        code("pare"): "parent",
        code("pcls"): "class",
        code("pidx"): "index",
    ]

    static func code(_ string: String) -> FourCharCode {
        string.utf8.reduce(0) { $0 << 8 | FourCharCode($1) }
    }

    // MARK: - To AppleScript

    static func descriptor(_ value: Any?) -> NSAppleEventDescriptor {
        switch value {
        case nil, is NSNull:
            return NSAppleEventDescriptor(typeCode: code("msng"))
        case let number as NSNumber:
            if CFGetTypeID(number) == CFBooleanGetTypeID() {
                return NSAppleEventDescriptor(boolean: number.boolValue)
            }
            if let int32 = Int32(exactly: number.doubleValue) {
                return NSAppleEventDescriptor(int32: int32)
            }
            return NSAppleEventDescriptor(double: number.doubleValue)
        case let string as String:
            return NSAppleEventDescriptor(string: string)
        case let date as Date:
            return NSAppleEventDescriptor(date: date)
        case let url as URL where url.isFileURL:
            return NSAppleEventDescriptor(fileURL: url)
        case let array as [Any]:
            let list = NSAppleEventDescriptor.list()
            for each in array {
                list.insert(descriptor(each), at: list.numberOfItems + 1)
            }
            return list
        case let dictionary as [String: Any]:
            let fields = NSAppleEventDescriptor.list()
            for key in dictionary.keys.sorted() {
                fields.insert(NSAppleEventDescriptor(string: key), at: fields.numberOfItems + 1)
                fields.insert(descriptor(dictionary[key]), at: fields.numberOfItems + 1)
            }
            let record = NSAppleEventDescriptor.record()
            record.setDescriptor(fields, forKeyword: code("usrf"))
            return record
        case let descriptor as NSAppleEventDescriptor:
            return descriptor
        default:
            return NSAppleEventDescriptor(string: String(describing: value!))
        }
    }

    // MARK: - From AppleScript

    static func value(_ descriptor: NSAppleEventDescriptor) -> Any {
        switch descriptor.descriptorType {
        case typeNull:
            return NSNull()
        case typeTrue, typeFalse, typeBoolean:
            return descriptor.booleanValue
        case typeSInt16, typeSInt32, typeUInt16:
            return Int(descriptor.int32Value)
        case typeSInt64, typeUInt32, typeUInt64:
            if let data = descriptor.coerce(toDescriptorType: typeSInt64)?.data, data.count == 8 {
                return Int(data.withUnsafeBytes { $0.loadUnaligned(as: Int64.self) })
            }
            return descriptor.doubleValue
        case typeIEEE32BitFloatingPoint, typeIEEE64BitFloatingPoint:
            return descriptor.doubleValue
        case typeLongDateTime:
            return descriptor.dateValue ?? NSNull()
        case typeFileURL, typeAlias, code("bmrk"):
            return descriptor.fileURLValue ?? NSNull()
        case typeAEList:
            return (0 ..< descriptor.numberOfItems).map { value(descriptor.atIndex($0 + 1)!) }
        case typeAERecord:
            return record(descriptor)
        case typeType, typeEnumerated:
            let value = descriptor.typeCodeValue
            return value == code("msng") ? NSNull() : fourCharString(value)
        default:
            return descriptor.stringValue ?? NSNull()
        }
    }

    private static func record(_ descriptor: NSAppleEventDescriptor) -> [String: Any] {
        var result: [String: Any] = [:]
        let count = descriptor.numberOfItems
        guard count > 0 else {
            return result
        }
        for index in 1 ... count {
            let keyword = descriptor.keywordForDescriptor(at: index)
            guard let field = descriptor.atIndex(index) else {
                continue
            }
            if keyword == code("usrf") {
                var item = 1
                while item < field.numberOfItems {
                    if let key = field.atIndex(item)?.stringValue, let fieldValue = field.atIndex(item + 1) {
                        result[key] = value(fieldValue)
                    }
                    item += 2
                }
            } else {
                result[recordKeyNames[keyword] ?? fourCharString(keyword)] = value(field)
            }
        }
        return result
    }

    private static func fourCharString(_ code: FourCharCode) -> String {
        String(bytes: [24, 16, 8, 0].map { UInt8((code >> $0) & 0xFF) }, encoding: .macOSRoman) ?? String(code)
    }
}
