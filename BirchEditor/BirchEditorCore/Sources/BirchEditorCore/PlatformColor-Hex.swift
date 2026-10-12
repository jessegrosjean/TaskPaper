//
//  PlatformColor-Hex.swift
//  BirchEditorCore
//

#if os(macOS)
import AppKit
#else
import UIKit
#endif

extension PlatformColor {
    /// "#RRGGBB", for substituting into style sheets.
    var hexString: String {
        #if os(macOS)
        guard let rgbColor = usingType(.componentBased) else {
            return "FFFFFF"
        }
        let (red, green, blue) = (rgbColor.redComponent, rgbColor.greenComponent, rgbColor.blueComponent)
        #else
        var red: CGFloat = 0, green: CGFloat = 0, blue: CGFloat = 0, alpha: CGFloat = 0
        guard getRed(&red, green: &green, blue: &blue, alpha: &alpha) else {
            return "FFFFFF"
        }
        #endif
        return String(format: "#%02X%02X%02X", Int(round(red * 0xFF)), Int(round(green * 0xFF)), Int(round(blue * 0xFF)))
    }
}
