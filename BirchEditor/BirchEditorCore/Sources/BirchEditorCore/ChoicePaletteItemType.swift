//
//  MenuItemType.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 8/14/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import JavaScriptCore

// JS calls these members on the thread that evaluates JS (always main).
// @MainActor on the @objc protocol leaves the ObjC metadata unchanged for
// JSExport scraping.
@MainActor
@objc public protocol ChoicePaletteItemType: JSExport {
    weak var parent: ChoicePaletteItemType? { get set }
    var children: [ChoicePaletteItemType] { get }
    var ancestors: [ChoicePaletteItemType] { get }
    var descendents: [ChoicePaletteItemType] { get }

    var type: String { get }
    var title: String { get }
    var titleMatchIndexes: JSValue? { get set }
    var indentationLevel: Int { get }
    var representedObject: Any? { get }

    var isGroup: Bool { get }
    var isSelectable: Bool { get }

    func cloneItem() -> ChoicePaletteItemType
    func cloneBranch() -> ChoicePaletteItemType
    func appendChild(_ child: ChoicePaletteItemType)
}

@MainActor
public class ChoicePaletteItem: NSObject, ChoicePaletteItemType {
    public var type: String
    public var title: String
    public var titleMatchIndexes: JSValue?
    public var representedObject: Any?
    public weak var parent: ChoicePaletteItemType?
    public var children: [ChoicePaletteItemType]

    public var isGroup: Bool {
        return type == "group"
    }

    public var isSelectable: Bool {
        return !(type == "group" || type == "label")
    }

    public init(type: String, title: String) {
        self.type = type
        self.title = title
        children = []
    }

    public var ancestors: [ChoicePaletteItemType] {
        var ancestors = [ChoicePaletteItemType]()
        var eachParent = parent
        while let each = eachParent {
            ancestors.append(each)
            eachParent = each.parent
        }
        return ancestors
    }

    var ancestorsWithSelf: [ChoicePaletteItemType] {
        var result = ancestors
        result.insert(self, at: 0)
        return result
    }

    public var descendents: [ChoicePaletteItemType] {
        var descendants = [ChoicePaletteItemType]()
        func visit(_ item: ChoicePaletteItemType) {
            for each in item.children {
                descendants.append(each)
                visit(each)
            }
        }
        visit(self)
        return descendants
    }

    public var indentationLevel: Int {
        var level = 0
        var each = parent
        while each != nil {
            level += 1
            each = each?.parent
        }
        return level
    }

    public func appendChild(_ child: ChoicePaletteItemType) {
        child.parent = self
        children.append(child)
    }

    public func cloneBranch() -> ChoicePaletteItemType {
        func recursiveCloneItem(_ item: ChoicePaletteItemType) -> ChoicePaletteItemType {
            let clone = item.cloneItem()
            for each in item.children {
                clone.appendChild(recursiveCloneItem(each))
            }
            return clone
        }
        return recursiveCloneItem(self)
    }

    public func cloneItem() -> ChoicePaletteItemType {
        let clone = ChoicePaletteItem(type: type, title: title)
        clone.representedObject = representedObject
        return clone
    }
}

@MainActor
public func flattenChoicePaletteItemBranches(_ choicePaletteItems: [ChoicePaletteItemType]) -> [ChoicePaletteItemType] {
    var flat = [ChoicePaletteItemType]()
    for each in choicePaletteItems {
        flat.append(each)
        for eachDescendant in each.descendents {
            flat.append(eachDescendant)
        }
    }
    return flat
}
