//
//  String-RangeExtensions.swift
//  TextInputClientText
//
//  Created by Laurel Grosjean on 2/4/17.
//  Copyright © 2017 Jesse Grosjean. All rights reserved.
//

import AppKit

extension NSMutableAttributedString {
    func replaceCharacters(in range: NSRange, with str: Any) {
        if let string = str as? NSAttributedString {
            replaceCharacters(in: range, with: string)
        } else {
            replaceCharacters(in: range, with: str as! String)
        }
    }
}
