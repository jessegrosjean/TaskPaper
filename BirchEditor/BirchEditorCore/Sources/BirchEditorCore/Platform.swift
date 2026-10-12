//
//  Platform.swift
//  BirchEditorCore
//

#if os(macOS)
import AppKit

public typealias PlatformColor = NSColor
public typealias PlatformFont = NSFont
public typealias PlatformImage = NSImage
public typealias PlatformBezierPath = NSBezierPath

extension NSFont {
    /// The user's default font for document text.
    static var defaultUserFont: NSFont {
        NSFont.userFont(ofSize: 0)!
    }

    static var defaultSystemFont: NSFont {
        NSFont.systemFont(ofSize: 0)
    }
}

#else
import UIKit

public typealias PlatformColor = UIColor
public typealias PlatformFont = UIFont
public typealias PlatformImage = UIImage
public typealias PlatformBezierPath = UIBezierPath

extension UIFont {
    /// The user's default font for document text.
    static var defaultUserFont: UIFont {
        UIFont.preferredFont(forTextStyle: .body)
    }

    static var defaultSystemFont: UIFont {
        UIFont.systemFont(ofSize: UIFont.systemFontSize)
    }
}

// AppKit spellings, so drawing code reads the same on both platforms.
extension UIBezierPath {
    func line(to point: CGPoint) {
        addLine(to: point)
    }

    func appendOval(in rect: CGRect) {
        append(UIBezierPath(ovalIn: rect))
    }
}

extension UIColor {
    convenience init(srgbRed red: CGFloat, green: CGFloat, blue: CGFloat, alpha: CGFloat) {
        self.init(red: red, green: green, blue: blue, alpha: alpha)
    }

    static var textColor: UIColor {
        .label
    }
}
#endif

/// The graphics context being drawn into.
@MainActor
func currentCGContext() -> CGContext? {
    #if os(macOS)
    NSGraphicsContext.current?.cgContext
    #else
    UIGraphicsGetCurrentContext()
    #endif
}
