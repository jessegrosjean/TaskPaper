//
//  CrossPlatform.swift
//  BirchOutline
//
//  Created by Jesse Grosjean on 7/10/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import AppKit

extension ChangeKind {
    public init?(changeKind: NSDocument.ChangeType) {
        switch changeKind {
        case .changeDone:
            self = .done
        case .changeUndone:
            self = .undone
        case .changeRedone:
            self = .redone
        case .changeCleared:
            self = .cleared
        //case ChangeReadOtherContents:
        //case ChangeAutosaved:
        //case ChangeDiscardable:
        default:
            return nil
        }
    }
    
    public func toCocoaChangeKind() -> NSDocument.ChangeType {
        switch self {
        case .done:
            return .changeDone
        case .undone:
            return .changeUndone
        case .redone:
            return .changeRedone
        case .cleared:
            return .changeCleared
        }
    }
}

func cpAlert(_ messageText: String, informativeText: String = "") {
    print("\(messageText)\n\n\(informativeText)")
}
