//
//  SettingsLayout.swift
//  BirchEditor
//
//  Settings' two-column layout: right-aligned row labels, a column of
//  controls, and small captions under them.
//

import AppKit
import SwiftUI

enum SettingsLayout {
    static let width: CGFloat = 560

    /// The most a label takes before it wraps; the column is as wide as the widest label.
    static let labelWidth: CGFloat = 100

    static let margins = EdgeInsets(top: 20, leading: 20, bottom: 20, trailing: 20)
    static let columnSpacing: CGFloat = 8
    static let groupSpacing: CGFloat = 16
    static let stackSpacing: CGFloat = 6
    static let checkboxIndent: CGFloat = 18
    static let captionTrailing: CGFloat = 50

    static var controlWidth: CGFloat {
        width - margins.leading - margins.trailing - labelWidth - columnSpacing
    }

    static var captionWidth: CGFloat {
        controlWidth - captionTrailing
    }

    static var smallFont: Font {
        .system(size: NSFont.smallSystemFontSize)
    }
}

struct SettingsGrid<Content: View>: View {
    @ViewBuilder var content: Content

    var body: some View {
        Grid(alignment: .leadingFirstTextBaseline, horizontalSpacing: SettingsLayout.columnSpacing, verticalSpacing: SettingsLayout.groupSpacing) {
            content
        }
        .toggleStyle(.checkbox)
        // Sized to its content and centered, so the pane balances in any language.
        .fixedSize(horizontal: true, vertical: false)
        .padding(SettingsLayout.margins)
        .frame(width: SettingsLayout.width, alignment: .top)
    }
}

/// Offers its content at most `cap` points and wraps it there, taking only the
/// width it uses. A `.frame(maxWidth:)` in a grid sized to its content clips one
/// long line instead.
struct WidthCap: Layout {
    let cap: CGFloat
    var alignment: HorizontalAlignment = .leading

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache _: inout ()) -> CGSize {
        subviews.first?.sizeThatFits(capped(proposal.width)) ?? .zero
    }

    func placeSubviews(in bounds: CGRect, proposal _: ProposedViewSize, subviews: Subviews, cache _: inout ()) {
        let trailing = alignment == .trailing
        subviews.first?.place(
            at: CGPoint(x: trailing ? bounds.maxX : bounds.minX, y: bounds.minY),
            anchor: trailing ? .topTrailing : .topLeading,
            proposal: capped(bounds.width)
        )
    }

    func explicitAlignment(of guide: VerticalAlignment, in bounds: CGRect, proposal _: ProposedViewSize, subviews: Subviews, cache _: inout ()) -> CGFloat? {
        subviews.first.map { bounds.minY + $0.dimensions(in: capped(bounds.width))[guide] }
    }

    private func capped(_ width: CGFloat?) -> ProposedViewSize {
        ProposedViewSize(width: min(width ?? .infinity, cap), height: nil)
    }
}

/// A grid row: the label, then a colon, beside a column of controls.
struct SettingsRow<Content: View>: View {
    let label: LocalizedStringResource
    @ViewBuilder let content: Content

    init(_ label: LocalizedStringResource, @ViewBuilder content: () -> Content) {
        self.label = label
        self.content = content()
    }

    var body: some View {
        GridRow {
            WidthCap(cap: SettingsLayout.labelWidth, alignment: .trailing) {
                Text("\(String(localized: label)):", comment: "A settings row's label, then a colon")
                    .multilineTextAlignment(.trailing)
            }
            .gridColumnAlignment(.trailing)

            VStack(alignment: .leading, spacing: SettingsLayout.stackSpacing) {
                content
            }
            .gridColumnAlignment(.leading)
        }
    }
}

/// Small secondary text under a row's controls; indented to line up with a
/// checkbox's title.
struct SettingsCaption: View {
    let text: LocalizedStringResource
    var indented = false

    init(_ text: LocalizedStringResource, indented: Bool = false) {
        self.text = text
        self.indented = indented
    }

    var body: some View {
        let indent = indented ? SettingsLayout.checkboxIndent : 0
        WidthCap(cap: SettingsLayout.captionWidth - indent) {
            Text(text)
                .font(SettingsLayout.smallFont)
                .foregroundStyle(.secondary)
        }
        .padding(.leading, indent)
    }
}
