//
//  CGRect.swift
//  BirchEditor
//
//  Created by Jesse Grosjean on 7/5/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

import Foundation

extension CGRect {
    var minXminY: CGPoint {
        return CGPoint(x: minX, y: minY)
    }

    var minXmaxY: CGPoint {
        return CGPoint(x: minX, y: maxY)
    }

    var maxXminY: CGPoint {
        return CGPoint(x: maxX, y: minY)
    }

    var maxXmaxY: CGPoint {
        return CGPoint(x: maxX, y: maxY)
    }

    func rectByCenteringInRect(_ outerRect: CGRect) -> CGRect {
        var centeredRect = self
        centeredRect.origin.x = outerRect.origin.x + (outerRect.size.width - centeredRect.size.width) / 2.0
        centeredRect.origin.y = outerRect.origin.y + (outerRect.size.height - centeredRect.size.height) / 2.0
        return centeredRect
    }

    public func rectByTranslating(_ delta: CGPoint) -> CGRect {
        var translatedRect = self
        translatedRect.origin.x += delta.x
        translatedRect.origin.y += delta.y
        return translatedRect
    }
}
