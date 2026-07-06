# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TaskPaper is a macOS plain-text to-do list app. It is shared source for license holders — do not remove licensing code or redistribute binaries without permission.

## Architecture

The codebase has a layered design where core logic lives in TypeScript and the native macOS UI is Swift:

```
TaskPaper/           → App-specific customization (6 Swift files)
BirchEditor.swift/   → Swift UI layer (NSTextView editor, document, windows, pickers)
birch-editor.js/     → View model in TypeScript (editor state, selection, style calculations)
BirchOutline.swift/  → Swift wrapper around JS model
birch-outline.js/    → Data model in TypeScript (outline, items, attributed strings, query language, undo)
```

Swift communicates with JavaScript via JavaScriptCore. The JS layers are bundled by esbuild into IIFE bundles in `min/` directories (globals `birchoutline`/`bircheditor`), which Xcode copies into the app at build time. Both packages are fully strict TypeScript (`strict: true`, zero `@ts-nocheck`). The `src/index.ts` entries use TS `export =` and define the Swift-facing globals — their property names are frozen (each package has a `test/index-spec.ts` guarding the list); never use `export default` there. birch-editor imports birch-outline through deep module paths (`birch-outline/src/outline` etc.) because the `export =` package entry can't be named-imported.

`birch-editor.js` depends on `birch-outline.js` via npm link (local file reference in package.json).

## Build Commands

### JavaScript (requires Node >= 20; `.nvmrc` says 24)

```bash
cd BirchOutline/birch-outline.js && npm run start   # esbuild --watch
cd BirchEditor/birch-editor.js && npm run start     # esbuild --watch
```

Per-package npm scripts: `typecheck` (tsc --noEmit), `lint` (eslint), `test` (mocha 10 + tsx), `bundle` (esbuild), `dist` (typecheck && lint && test && bundle — what javascript.sh runs). Bundles are unminified on purpose (readable crash logs).

The shipped bundles are the committed files `BirchOutline/BirchOutline.swift/Dependencies/birchoutline.js` and `BirchEditor/BirchEditor.swift/Dependencies/bircheditor.js`. Next to each lives a committed `.sha256` manifest hashing the bundle and its inputs (`src/**`, tsconfig/esbuild config, package.json, package-lock.json). The `javascript.sh` build phase (first phase of every app target) verifies these: when manifests match, builds need no JS toolchain (this is the fresh-clone path); when JS sources have changed, it rebuilds via `npm run dist` (Node >= 20 from PATH or the newest nvm v2x install), refreshes `Dependencies/*.js` + manifests, and the changed files must be committed together with the source changes. If a rebuild is needed but Node/node_modules are missing or the build/tests fail, the Xcode build fails with an actionable error instead of silently shipping stale bundles.

### Xcode

Build targets via Xcode or command line:
```bash
xcodebuild -project TaskPaper.xcodeproj -scheme "TaskPaper" build           # App Store
xcodebuild -project TaskPaper.xcodeproj -scheme "TaskPaper Direct" build    # Direct sales (Paddle)
xcodebuild -project TaskPaper.xcodeproj -scheme "TaskPaper Setapp" build    # Setapp
```

### Dependencies

- **Carthage**: `carthage update --platform macOS` (Sparkle for auto-updates, Paddle for licensing)
- **SPM**: Sparkle 2.x, Setapp framework (resolved automatically by Xcode)
- **npm**: `npm install` in each JS package directory

### Release

1. Edit `TaskPaper/TaskPaper-Direct-Notes.md` with release notes
2. Update bundle version number in `build.sh` (hardcoded)
3. Run `./build.sh` — builds Direct, Direct Preview, App Store, and Setapp variants
4. Direct/Setapp output goes to `build/TaskPaper-Candidate-(###)/`; App Store goes to Xcode Organizer

## Testing

### JavaScript tests (Mocha 10 + Chai, TypeScript via tsx)
```bash
cd BirchOutline/birch-outline.js && npm test    # 321 specs + 1 pending
cd BirchEditor/birch-editor.js && npm test      # 197 specs + 3 pending
```
Test specs are in each package's `test/*-spec.ts`.

### Swift tests (XCTest)
```bash
xcodebuild -project TaskPaper.xcodeproj -scheme "TaskPaper" test
```
Test files:
- `BirchOutline/BirchOutline.swift/Common/Tests/` — Item, Outline, JavaScriptContext tests
- `BirchEditor/BirchEditor.swift/BirchEditorTests/` — Document, Editor, Storage, StyleSheet tests
- `TaskPaperTests/` — App-level tests (currently placeholder)

## Key Conventions

- The JS layers are strict TypeScript (originally converted from CoffeeScript; conversion artifacts are gone), bundled by esbuild, typechecked by tsc, linted by eslint 9 (flat config). Inline `NOTE:` comments mark preserved live oddities and fixed latent bugs from the CoffeeScript era — read them before "fixing" odd-looking code
- Date parsing uses a PEG.js grammar (`date-time-parser.pegjs`); the generated parsers (`src/*-parser.js`) are checked in — regenerate with pegjs/peggy if the grammar changes
- Styling uses LESS (`TaskPaper/Default.less`, `TaskPaper/base-stylesheet.less`)
- AppleScript support is defined in `TaskPaper/TaskPaper.sdef`
- Three distribution variants share plist files: `TaskPaper-Info.plist`, `TaskPaper-Direct-Info.plist`, `TaskPaper-Setapp-Info.plist`
- Version is set via `MARKETING_VERSION` in the Xcode project; bundle version is hardcoded in `build.sh`

## Todo

### Bugs (tracked for next release)

- Fix: Expand/Contract by Level gets stuck when a row has extra indentation (over-indented children)
- Fix: Titlebar does not show background color until you scroll
- Fix: Sidebar projects auto-expand when dropping items onto them — should stay collapsed or delay expansion
  https://support.hogbaysoftware.com/t/preventing-projects-from-expanding-in-the-sidebar/6080

### Bugs (open, unresolved)

- `item-wrap-to-column` display corruption when switching stylesheets — layout distorts and persists until document is reopened. Confirmed by multiple users.
  https://support.hogbaysoftware.com/t/item-wrap-to-column-bug/6126
- Search bar occasionally appears at wrong position on the page. Intermittent, hard to reproduce.
  https://support.hogbaysoftware.com/t/taskpaper-3-9-4-preview-486-487/6186
- Emoji/emoticon characters return empty search results.
  https://support.hogbaysoftware.com/t/search-and-emoticons/5606
- Sidebar peek shows a vertical bar artifact during window resize (cosmetic).
  https://support.hogbaysoftware.com/t/bug-with-temporary-sidebar-peek/6035

### Crash report analysis (13 crash points reviewed 2026-02-19)

Fixed crashes:
- `fillBackingStoreAttributesInRange` index out of range — paragraph/item count mismatch during JS→Swift sync. Fixed with guard checks. (3 crash points: DRGI1, CU7t)
- `rectForCancelButton` infinite recursion on macOS 26.x — Apple refactored NSSearchField internals causing mutual recursion with super call. Fixed by removing rect overrides. (4 crash points: CvFd, D5uR, DGIJ, DNyH)
- `OutlineDocument.read` force-unwrap nil — non-UTF8 data caused crash opening documents. Fixed with guard-let in current code. (3 crash points: CtUW, Dufs, k3Ui)

Not actionable (Apple framework bugs, no TaskPaper code in stack):
- QuartzCore Metal lock corruption in MetalContext destructor (BuHH)
- Autorelease pool over-release on macOS 12.0.1 (DcWJ)

Monitor:
- Exception during view drawing on macOS 26.2, current build 487, 1 report, no TaskPaper code in stack — likely AppKit bug (Cc7f)
- Exception in `makeFirstResponder` during search bar hide, old build 477, 1 report (1HFM)

### Feature requests (from forum and web)

- Better visual feedback for active filters/searches — make it clearer which filter or project is currently applied.
  https://support.hogbaysoftware.com/t/new-feature-request/3478
- Search results should optionally show child nodes of matching items.
  https://support.hogbaysoftware.com/t/request-search-feature-should-optionally-show-child-nodes/1413
- Jump to next/previous project keyboard shortcuts.
  https://support.hogbaysoftware.com/t/feature-request-jump-to-next-previous-project/1407
- Horizontal divider lines for visual separation between sections.
  https://support.hogbaysoftware.com/t/feature-request-horizontal-divders/2063
- Paragraph/row border decorations in stylesheets (currently only background-color works for full-row styling).
  https://support.hogbaysoftware.com/t/paragraph-formatting/5602
- Enhanced sidebar styling — allow color-coding sidebar items by tag.
  https://support.hogbaysoftware.com/t/unable-to-style-taskbar-elements-in-taskpaper/5778
- Maintain focus/frame when file is externally edited (relevant for AI tool integrations).
  https://support.hogbaysoftware.com/t/maintain-frame-when-file-externally-edited/5755
- Improved scripting/API documentation.
  https://support.hogbaysoftware.com/t/suggestion-improving-scripting-guide-and-api-documentation/1751
