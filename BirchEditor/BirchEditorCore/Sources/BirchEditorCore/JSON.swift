//
//  JSON.swift
//  Birch
//
//  Created by Jesse Grosjean on 5/31/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import Foundation
import os

private let log = Logger(subsystem: "com.hogbaysoftware.BirchEditorCore", category: "JSON")

extension String {
    func JSONValue() -> Any? {
        if count == 0 {
            return nil
        }

        do {
            return try JSONSerialization.jsonObject(with: data(using: String.Encoding.utf8)!, options: JSONSerialization.ReadingOptions())
        } catch {
            log.error("Couldn't parse JSON: \(error, privacy: .public)")
        }

        return nil
    }
}

func JSONRepresentation(_ jsonObject: Any) -> String? {
    // JSONSerialization raises an Objective-C exception for non-JSON values.
    guard JSONSerialization.isValidJSONObject([jsonObject]) else {
        return nil
    }
    do {
        let data = try JSONSerialization.data(withJSONObject: jsonObject, options: JSONSerialization.WritingOptions())
        return NSString(data: data, encoding: String.Encoding.utf8.rawValue) as String?
    } catch {
        log.error("Couldn't write JSON: \(error, privacy: .public)")
    }
    return nil
}
