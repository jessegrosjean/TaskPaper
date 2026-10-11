//
//  FindPanelView.swift
//  BirchEditor
//

import SwiftUI

enum FindPanelAction {
    case next
    case previous
    case replace
    case replaceAll
    case close
}

// Bumped to move focus to the find field.
@MainActor
@Observable
final class FindPanelFocus {
    var findFieldRequests = 0
}

// Find and replace fields, laid out like Bike's find panel.
struct FindPanelView: View {
    @Bindable var model: FindModel
    let focus: FindPanelFocus
    let perform: (FindPanelAction) -> Void

    private enum Field {
        case find
        case replace
    }

    @FocusState private var focusedField: Field?
    @Environment(\.displayScale) private var displayScale

    // Measured so the replace row lines up under the find row. A Grid
    // won't widen its field column to fill the panel.
    @State private var leadingWidth: CGFloat = 0
    @State private var trailingWidth: CGFloat = 0

    var body: some View {
        VStack(spacing: 0) {
            // One device pixel, like the titlebar separator.
            Rectangle()
                .fill(Color(nsColor: .separatorColor))
                .frame(height: 1 / displayScale)
            // Inset like the search bar's icon and close button.
            rows
                .padding(.horizontal, 13.5)
                .padding(.vertical, 8)
        }
        .onExitCommand { perform(.close) }
        .onChange(of: focus.findFieldRequests) {
            focusedField = .find
        }
    }

    private var rows: some View {
        VStack(alignment: .leading, spacing: 8) {
            HStack(spacing: 8) {
                optionToggles
                    .onGeometryChange(for: CGFloat.self) { $0.size.width } action: { leadingWidth = $0 }
                findField
                HStack(spacing: 8) {
                    ControlGroup {
                        Button { perform(.previous) } label: { Image(systemName: "chevron.backward") }
                        Button { perform(.next) } label: { Image(systemName: "chevron.forward") }
                    }
                    .fixedSize()
                    .disabled(!model.isReady)
                    Button("Done") { perform(.close) }
                }
                .onGeometryChange(for: CGFloat.self) { $0.size.width } action: { trailingWidth = $0 }
            }
            HStack(spacing: 8) {
                Color.clear
                    .frame(width: leadingWidth, height: 1)
                replaceField
                ControlGroup {
                    Button("Replace") { perform(.replace) }
                    Button("All") { perform(.replaceAll) }
                }
                .frame(width: trailingWidth)
                .disabled(!model.isReady)
            }
        }
    }

    private var optionToggles: some View {
        ControlGroup {
            optionToggle(.matchCase, image: "case-sensitive", help: "Match Case")
            optionToggle(.matchWholeWord, image: "whole-word", help: "Match Whole Word")
            optionToggle(.useRegularExpression, image: "regex", help: "Use Regular Expression")
        }
        .fixedSize()
    }

    private func optionToggle(_ option: FindQuery.Options, image: String, help: LocalizedStringKey) -> some View {
        Toggle(isOn: Binding(
            get: { model.options.contains(option) },
            set: { isOn in
                if isOn {
                    model.options.insert(option)
                } else {
                    model.options.remove(option)
                }
            }
        )) {
            Image(image)
        }
        .toggleStyle(.button)
        .help(help)
    }

    private var findField: some View {
        HStack(spacing: 4) {
            TextField("Find", text: $model.findText)
                .textFieldStyle(.plain)
                .focused($focusedField, equals: .find)
                .onSubmit { perform(.next) }
                .onKeyPress(.return, phases: .down) { press in
                    guard press.modifiers.contains(.shift) else {
                        return .ignored
                    }
                    perform(.previous)
                    return .handled
                }
                .onKeyPress(keys: [.tab, Self.backTab]) { _ in
                    focusedField = .replace
                    return .handled
                }
            if let matchCount = model.matchCount {
                Text(matchCount, format: .number)
                    .foregroundStyle(.tertiary)
            }
        }
        .findFieldBezel(Capsule())
        .frame(minWidth: 200, maxWidth: .infinity)
    }

    private var replaceField: some View {
        TextField("Replace", text: $model.replaceText)
            .textFieldStyle(.plain)
            .focused($focusedField, equals: .replace)
            .onSubmit { perform(.replace) }
            .onKeyPress(keys: [.tab, Self.backTab]) { _ in
                focusedField = .find
                return .handled
            }
            .findFieldBezel(RoundedRectangle(cornerRadius: 5))
            .frame(maxWidth: .infinity)
    }

    private static let backTab = KeyEquivalent("\u{19}")
}

private extension View {
    // Bike's transparent bezel: a light fill with a hairline border.
    func findFieldBezel(_ shape: some Shape) -> some View {
        padding(.horizontal, 8)
            .padding(.vertical, 4)
            .background(shape.fill(Color(nsColor: .findFieldFill)))
            .overlay(shape.stroke(Color(nsColor: .findFieldBorder), lineWidth: 1))
    }
}

private extension NSColor {
    static let findFieldFill = appearanceAware(
        light: NSColor.white.withAlphaComponent(0.55),
        dark: NSColor.white.withAlphaComponent(0.06)
    )

    static let findFieldBorder = appearanceAware(
        light: NSColor.black.withAlphaComponent(0.08),
        dark: NSColor.white.withAlphaComponent(0.10)
    )

    static func appearanceAware(light: NSColor, dark: NSColor) -> NSColor {
        NSColor(name: nil) { appearance in
            appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? dark : light
        }
    }
}
