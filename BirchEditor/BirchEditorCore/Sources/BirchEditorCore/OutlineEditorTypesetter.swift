//
//  OutlineEditorTypesetter.swift
//  TaskPaper
//
//  Created by Jesse Grosjean on 7/3/16.
//  Copyright © 2005–2018 Jesse Grosjean. All rights reserved.
//

#if os(macOS)
import AppKit

// Line geometry is customized by OutlineEditorLayoutManager's delegate
// methods. The only thing left here, with no delegate equivalent, is giving
// the extra line fragment the editor's attributes instead of the text view's
// typing attributes.
//
// TextKit1 performs all layout for NSTextView on the main thread, so the
// override below asserts main-actor isolation at runtime.
@MainActor
public class OutlineEditorTypesetter: NSATSTypesetter {
    public override var attributesForExtraLineFragment: [NSAttributedString.Key: Any] {
        guard let layoutManager = layoutManager as? OutlineEditorLayoutManager else {
            return super.attributesForExtraLineFragment
        }

        // assumeIsolated can only return Sendable values; hand the
        // non-Sendable dictionary out through an unsafe local instead.
        nonisolated(unsafe) var attributes: [NSAttributedString.Key: Any]?
        nonisolated(unsafe) let lm = layoutManager
        MainActor.assumeIsolated {
            attributes = lm.outlineEditor.computedStyle?.inheritedAttributedStringValues
        }
        return attributes ?? super.attributesForExtraLineFragment
    }
}
#endif
