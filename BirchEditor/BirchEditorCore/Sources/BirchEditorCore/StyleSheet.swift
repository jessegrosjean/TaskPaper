//
//  StyleSheet.swift
//  Birch
//
//  Created by Jesse Grosjean on 6/8/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

#if os(macOS)
import AppKit
#else
import UIKit
#endif

import BirchOutline
import JavaScriptCore
import os

private let log = Logger(subsystem: "com.hogbaysoftware.BirchEditorCore", category: "StyleSheet")

let baseStyleSheetURL = Bundle.main.url(forResource: "base-stylesheet", withExtension: "less")!
let baseStyleSheetLESS = (try? String(contentsOf: baseStyleSheetURL, encoding: String.Encoding.utf8)) ?? ""
let DefaultStyleSheetURL = "DefaultStyleSheetURL"
public let BUserFontSizeDefaultsKey = "BUserFontSizeDefaultsKey"
public let BShowTaskCheckboxes = "BShowTaskCheckboxes"
public let BInstalledStyleSheets = "BInstalledStyleSheets"

@MainActor
public class StyleSheet {
    public static let sharedInstance = BirchEditor.createStyleSheet(nil)

    let jsStyleSheet: JSValue
    var styleKeysToCocoaStyles: [String: ComputedStyle] = [:]

    public static var styleSheetsURLs: [URL] {
        let fileManager = FileManager.default

        if let url = try? fileManager.URLForApplicationsStyleSheetsDirectory(inDomain: .userDomainMask, appropriateForURL: nil, create: true) {
            if let styleSheetURLs = try? fileManager.contentsOfDirectory(at: url, includingPropertiesForKeys: [URLResourceKey.isDirectoryKey], options: .skipsHiddenFiles) {
                return styleSheetURLs.filter { $0.pathExtension == "less" }.sorted(by: { (a, b) -> Bool in
                    a.lastPathComponent.localizedStandardCompare(b.lastPathComponent) == .orderedAscending
                })
            }
        }

        return [URL]()
    }

    public static var defaultStyleSheetURL: URL {
        // Occasionally this returns nil even when I'm sure that DefaultStyleSheetURL is set. The times I've been able to reproduce this
        // are when both
        //   - Automatically Show Web Inspector for JSContexts
        //   - Automatically Pause Connection JSContexts
        // are selected.
        if let url = UserDefaults.standard.url(forKey: DefaultStyleSheetURL) {
            if FileManager.default.fileExists(atPath: url.path) {
                return url
            }
        }

        for each in styleSheetsURLs {
            if each.lastPathComponent == "Default.less" {
                return each
            }
        }

        return baseStyleSheetURL
    }

    public static func makeDefault(_ styleSheet: StyleSheet) {
        UserDefaults.standard.set(styleSheet.source, forKey: DefaultStyleSheetURL)
    }

    public init(source: URL?, scriptContext: BirchScriptContext) {
        self.source = source ?? StyleSheet.defaultStyleSheetURL

        var lessText = baseStyleSheetLESS

        if self.source != baseStyleSheetURL {
            let styleSheetLess = (try? String(contentsOf: self.source, encoding: .utf8)) ?? ""
            lessText += "\n\n\(styleSheetLess)"
        }

        #if os(macOS)
        let appearance = NSApp.effectiveAppearance.bestMatch(from: [.aqua, .darkAqua]) == .darkAqua ? "dark" : "light"
        let controlAccentColor = NSColor.controlAccentColor
        let selectedContentBackgroundColor = NSColor.selectedContentBackgroundColor
        #else
        let traits = UITraitCollection.current
        let appearance = traits.userInterfaceStyle == .dark ? "dark" : "light"
        let controlAccentColor = UIColor.tintColor.resolvedColor(with: traits)
        let selectedContentBackgroundColor = controlAccentColor
        #endif

        let userFontSize = max(8, UserDefaults.standard.integer(forKey: BUserFontSizeDefaultsKey))
        let showTaskCheckboxes = UserDefaults.standard.bool(forKey: BShowTaskCheckboxes)
        let processedLessText = lessText
            .replacingOccurrences(of: "$USER_FONT_SIZE", with: String(userFontSize))
            .replacingOccurrences(of: "$TASK_CHECKBOX_DONE", with: showTaskCheckboxes ? "checked" : "none")
            .replacingOccurrences(of: "$TASK_CHECKBOX", with: showTaskCheckboxes ? "unchecked" : "none")
            .replacingOccurrences(of: "$APPEARANCE", with: appearance)
            .replacingOccurrences(of: "$CONTROL_ACCENT_COLOR", with: controlAccentColor.hexString)
            .replacingOccurrences(of: "$SELECTED_CONTENT_BACKGROUND_COLOR", with: selectedContentBackgroundColor.hexString)

        jsStyleSheet = scriptContext.jsStyleSheetClass.construct(withArguments: [processedLessText])
    }

    public let source: URL

    // MARK: - Computed Styles

    public func computedStyleForElement(_ element: Any) -> ComputedStyle {
        return computedStyleForKeyPath(computedStyleKeyPathForElement(element))
    }

    func computedStyleKeyPathForElement(_ element: Any) -> String {
        return jsStyleSheet.invokeMethod("getComputedStyleKeyPathForElement", withArguments: [element]).toString()
    }

    func computedStyleForKeyPath(_ keyPath: String) -> ComputedStyle {
        if let computedStyle = styleKeysToCocoaStyles[keyPath] {
            return computedStyle
        }

        let jsComputedStyle = jsStyleSheet.invokeMethod("getComputedStyleForKeyPath", withArguments: [keyPath])
        let computedStyle = computedStyleFromJavascriptComputedStyle(jsComputedStyle)
        styleKeysToCocoaStyles[keyPath] = computedStyle
        return computedStyle
    }

    func computedStyleFromJavascriptComputedStyle(_ javaScriptStyle: JSValue?) -> ComputedStyle {
        var allValues: [NSAttributedString.Key: Any] = [:]

        if let javaScriptStyleDictionary = javaScriptStyle?.selfOrNil()?.toDictionary() as? [String: Any] {
            for (key, value) in javaScriptStyleDictionary {
                switch key {
                case "color":
                    allValues[.foregroundColor] = colorFromJSColor(value)

                case "background-color":
                    allValues[.backgroundColor] = colorFromJSColor(value)

                case "text-underline-color":
                    allValues[.underlineColor] = colorFromJSColor(value)

                case "text-strikethrough-color":
                    allValues[.strikethroughColor] = colorFromJSColor(value)

                case "text-baseline-offset":
                    allValues[.baselineOffset] = value as? NSNumber

                case "text-expansion":
                    allValues[.expansion] = value as? NSNumber

                case "text-decoration":
                    if let value = value as? String {
                        switch value {
                        case "none":
                            allValues[.underlineStyle] = nil
                            allValues[.strikethroughStyle] = nil
                        case "underline":
                            allValues[.underlineStyle] = NSUnderlineStyle.single.rawValue
                            allValues[.strikethroughStyle] = nil
                        case "line-through":
                            allValues[.underlineStyle] = nil
                            allValues[.strikethroughStyle] = NSUnderlineStyle.single.rawValue
                        default:
                            break
                        }
                    }

                case "text-underline":
                    if let value = value as? String {
                        allValues[.underlineStyle] = lineStyleFromString(value)?.rawValue
                    }

                case "text-strikethrough":
                    if let value = value as? String {
                        allValues[.strikethroughStyle] = lineStyleFromString(value)?.rawValue
                    }

                #if os(macOS)
                case "appearance":
                    switch value as! String {
                    case "NSAppearanceNameVibrantDark":
                        allValues[.appearance] = NSAppearance(named: NSAppearance.Name.vibrantDark)
                    case "NSAppearanceNameVibrantLight":
                        allValues[.appearance] = NSAppearance(named: NSAppearance.Name.vibrantLight)
                    case "NSAppearanceNameAqua":
                        allValues[.appearance] = NSAppearance(named: NSAppearance.Name.aqua)
                    default:
                        allValues[.appearance] = nil
                    }
                #endif

                case "guide-line-width":
                    allValues[.guideLineWidth] = value

                case "ui-scale":
                    allValues[.uiScale] = value

                case "item-indent":
                    allValues[.itemIndent] = value

                case "handle-border-width":
                    allValues[.handleBorderWidth] = value

                case "handle-size":
                    allValues[.handleSize] = value

                case "task-checkbox":
                    allValues[.taskCheckbox] = value as? String

                case "selection-background-color":
                    allValues[.selectionBackgroundColor] = colorFromJSColor(value)

                case "handle-color":
                    allValues[.handleColor] = colorFromJSColor(value)

                case "invisibles-color":
                    allValues[.invisiblesColor] = colorFromJSColor(value)

                case "drop-indicator-color":
                    allValues[.dropIndicatorColor] = colorFromJSColor(value)

                case "guide-line-color":
                    allValues[.guideLineColor] = colorFromJSColor(value)

                case "caret-color":
                    allValues[.caretColor] = colorFromJSColor(value)

                case "handle-border-color":
                    allValues[.handleBorderColor] = colorFromJSColor(value)

                case "error-text-color":
                    allValues[.errorTextColor] = colorFromJSColor(value)

                case "placeholder-color":
                    allValues[.placeholderColor] = colorFromJSColor(value)

                case "secondary-text-color":
                    allValues[.secondaryTextColor] = colorFromJSColor(value)

                case "top-padding-percent":
                    allValues[.topPaddingPercent] = value

                case "bottom-padding-percent":
                    allValues[.bottomPaddingPercent] = value

                case "typewriter-scroll-percent":
                    allValues[.typewriterScrollPercent] = value

                case "editor-wrap-to-column":
                    allValues[.editorWrapToColumn] = value

                case "item-wrap-to-column":
                    allValues[.itemWrapToColumn] = value

                default:
                    break
                }
            }

            allValues[.paragraphStyle] = paragraphStyleFromJSStyle(javaScriptStyleDictionary)
            #if os(macOS)
            allValues[.cursor] = cursorFromJSStyle(javaScriptStyleDictionary)
            #endif
            allValues[.font] = fontFromJSStyle(javaScriptStyleDictionary)
        }

        return ComputedStyle(allValues: allValues)
    }
}

func colorFromJSColor(_ value: Any) -> PlatformColor? {
    if let components = value as? [CGFloat] {
        return PlatformColor(srgbRed: components[0] / 255.0,
                       green: components[1] / 255.0,
                       blue: components[2] / 255.0,
                       alpha: components[3])
    }
    return nil
}

func numberFromJSNumber(_ value: Any) -> NSNumber? {
    if let number = value as? NSNumber {
        return number
    }
    return nil
}

func lineStyleFromString(_ string: String) -> NSUnderlineStyle? {
    var style: NSUnderlineStyle = []
    var pattern: NSUnderlineStyle = []
    var word: NSUnderlineStyle = []

    for each in string.split(separator: " ") {
        switch String(each) {
        case "NSUnderlineStyleNone":
            style = []
        case "NSUnderlineStyleSingle":
            style = NSUnderlineStyle.single
        case "NSUnderlineStyleThick":
            style = NSUnderlineStyle.thick
        case "NSUnderlineStyleDouble":
            style = NSUnderlineStyle.double
        // case "NSUnderlinePatternSolid":
        //    pattern = .patternSolid
        case "NSUnderlinePatternDot":
            pattern = .patternDot
        case "NSUnderlinePatternDash":
            pattern = .patternDash
        case "NSUnderlinePatternDashDot":
            pattern = .patternDashDot
        case "NSUnderlinePatternDashDotDot":
            pattern = .patternDashDotDot
        case "NSUnderlineByWord":
            word = .byWord
        default:
            break
        }
    }

    if style.isEmpty, pattern.isEmpty, word.isEmpty {
        return nil
    }

    return NSUnderlineStyle(rawValue: style.rawValue | pattern.rawValue | word.rawValue)
}

#if os(macOS)
@MainActor
func fontFromJSStyle(_ jsStyle: [String: Any]) -> NSFont? {
    let font = NSFont.userFont(ofSize: 0)!
    var fontTraitMask = NSFontTraitMask()
    var fontSize = font.pointSize
    var fontFamily = ""
    var fontWeight = 5

    if let fontFamilies = jsStyle["font-family"] as? [NSString] {
        for each in fontFamilies {
            let eachTrimmed = each.trimmingCharacters(in: CharacterSet.whitespaces)
            if eachTrimmed == "-apple-system" {
                fontFamily = NSFont.systemFont(ofSize: 0).fontName
            } else if eachTrimmed == "-apple-user" {
                fontFamily = NSFont.userFont(ofSize: 0)?.fontName ?? NSFont.systemFont(ofSize: 0).fontName
            } else {
                if let _ = NSFont(name: eachTrimmed, size: 10) {
                    fontFamily = eachTrimmed
                    break
                }
            }
        }
    }

    if fontFamily == "" {
        fontFamily = font.fontName
    }

    if let fontStyle = jsStyle["font-style"] as? String {
        switch fontStyle {
        case "normal":
            fontTraitMask.formUnion(.unitalicFontMask)
        case "italic":
            fontTraitMask.formUnion(.italicFontMask)
        default:
            log.error("Unrecognized font style: \(fontStyle, privacy: .public)")
        }
    }

    if let fontWeightString = jsStyle["font-weight"] as? String {
        switch fontWeightString {
        case "normal":
            fontWeight = 5
            fontTraitMask.formUnion(.unboldFontMask)
        case "bold":
            fontWeight = 9
            fontTraitMask.formUnion(.boldFontMask)
        default:
            if let weight = Int(fontWeightString) {
                fontWeight = weight
            } else {
                log.error("Unrecognized font weight: \(fontWeightString, privacy: .public)")
            }
        }
    }

    if let size = jsStyle["font-size"] as? NSNumber, size.floatValue > 0 {
        fontSize = CGFloat(size.floatValue)
    }

    return NSFontManager.shared.font(withFamily: fontFamily, traits: fontTraitMask, weight: fontWeight, size: fontSize)
}
#else
@MainActor
func fontFromJSStyle(_ jsStyle: [String: Any]) -> UIFont? {
    var fontSize = UIFont.defaultUserFont.pointSize
    if let size = jsStyle["font-size"] as? NSNumber, size.floatValue > 0 {
        fontSize = CGFloat(size.floatValue)
    }

    var descriptor = UIFont.defaultUserFont.fontDescriptor
    if let fontFamilies = jsStyle["font-family"] as? [NSString] {
        for each in fontFamilies {
            let eachTrimmed = each.trimmingCharacters(in: CharacterSet.whitespaces)
            if eachTrimmed == "-apple-system" {
                descriptor = UIFont.systemFont(ofSize: fontSize).fontDescriptor
                break
            } else if eachTrimmed == "-apple-user" {
                descriptor = UIFont.defaultUserFont.fontDescriptor
                break
            } else if let font = UIFont(name: eachTrimmed, size: fontSize) {
                descriptor = font.fontDescriptor
                break
            }
        }
    }

    var traits: UIFontDescriptor.SymbolicTraits = []
    if jsStyle["font-style"] as? String == "italic" {
        traits.insert(.traitItalic)
    }
    if let fontWeight = jsStyle["font-weight"] as? String, fontWeight == "bold" || (Int(fontWeight) ?? 0) >= 9 {
        traits.insert(.traitBold)
    }
    if let styled = descriptor.withSymbolicTraits(traits) {
        descriptor = styled
    }
    return UIFont(descriptor: descriptor, size: fontSize)
}
#endif

#if os(macOS)
func cursorFromJSStyle(_ jsStyle: [String: Any]) -> NSCursor? {
    if let cursor = jsStyle["cursor"] as? String {
        if cursor == "default" {
            return NSCursor.arrow
        } else if cursor == "pointer" {
            return NSCursor.pointingHand
        } else if cursor == "text" {
            return NSCursor.iBeam
        }
    }
    return nil
}
#endif

func paragraphStyleFromJSStyle(_ jsStyle: [String: Any]) -> NSParagraphStyle? {
    let paragraphStyle = NSMutableParagraphStyle.default.mutableCopy() as! NSMutableParagraphStyle

    if let number = jsStyle["line-height-multiple"] as? NSNumber, number.floatValue > 0 {
        paragraphStyle.lineHeightMultiple = CGFloat(number.floatValue)
    }

    if let number = jsStyle["paragraph-spacing-before"] as? NSNumber, number.floatValue > 0 {
        paragraphStyle.paragraphSpacingBefore = CGFloat(number.floatValue)
    }

    if let number = jsStyle["paragraph-spacing-after"] as? NSNumber, number.floatValue > 0 {
        paragraphStyle.paragraphSpacing = CGFloat(number.floatValue)
    }

    return paragraphStyle
}

@MainActor
public protocol StylesheetHolder {
    var styleSheet: StyleSheet? { get set }
}
