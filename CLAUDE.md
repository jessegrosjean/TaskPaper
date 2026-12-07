# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TaskPaper is a macOS plain-text to-do list app; an iOS version is starting as a standalone editor demo (`TaskPaperiOS/`). It is shared source for license holders — do not remove licensing code or redistribute binaries without permission.

## Architecture

The codebase has a layered design where core logic lives in TypeScript and the native UI is Swift:

```
TaskPaper/TaskPaper.xcodeproj   → Mac app project (TaskPaper, TaskPaper Direct, TaskPaper Setapp, taskpaper-cli)
TaskPaper/TaskPaper/             → Mac app customization
TaskPaper/TaskPaperTests/        → Mac app tests
TaskPaper/CLI/                   → `taskpaper` command line tool
TaskPaper/scripts/               → release scripts (see `scripts/RELEASE.md`)
TaskPaperiOS/                    → iOS app (TaskPaperiOS.xcodeproj; a standalone editor demo for now)
BirchEditor/BirchEditor.swift/   → Mac UI layer (NSTextView editor, document, windows, pickers), compiled into the Mac app targets
BirchEditor/BirchEditorCore/     → Swift package (macOS + iOS): editor core shared by both apps
birch-editor.js/                 → View model in TypeScript (editor state, selection, style calculations)
BirchOutline/BirchOutline.swift/ → Swift package (macOS + iOS): Swift wrapper around the JS model
birch-outline.js/                → Data model in TypeScript (outline, items, attributed strings, query language, undo)
```

`TaskPaper.xcworkspace` holds both app projects and both local packages; each app project also references the packages directly, so `xcodebuild -project` works. `BirchEditorCore` holds `OutlineEditor`, the TextKit 1 text storage, layout manager and text container, `StyleSheet`, attachment previews and the sidebar model. The Mac app uses it through `public` API, so new core members the app needs must be marked `public`. Platform differences in the core are `#if os(macOS)` blocks and the `PlatformColor`/`PlatformFont`/`PlatformImage`/`PlatformBezierPath` aliases (`Platform.swift`). The JS editor reaches the platform view through `OutlineEditorHost`, which each app's editor view controller implements (Mac: `OutlineEditorViewController-Host.swift`). Line geometry (item indents, task hanging indents, checkbox blanks, baseline centering, trailing invisibles, attachment preview gaps) lives in `OutlineEditorLayoutManager`'s `NSLayoutManagerDelegate` methods and `OutlineEditorTextContainer`, which both platforms share; the macOS-only `OutlineEditorTypesetter` only supplies the extra line fragment's attributes. The Objective-C text storage base and categories are the package's `BirchEditorObjC` target.

Swift communicates with JavaScript via JavaScriptCore. The JS layers are bundled by esbuild into IIFE bundles in `min/` directories (globals `birchoutline`/`bircheditor`), which Xcode copies into the app at build time. Both packages are fully strict TypeScript (`strict: true`, zero `@ts-nocheck`). The `src/index.ts` entries use TS `export =` and define the Swift-facing globals — their property names are frozen (each package has a `test/index-spec.ts` guarding the list); never use `export default` there. birch-editor imports birch-outline modules through the package's `exports` map (`birch-outline/outline`, `birch-outline/automation` etc.) because the `export =` package entry can't be named-imported. Both use TS `module: preserve` + `moduleResolution: bundler`; Less runs from its environment-free core (`src/less.ts`, Less 2 math semantics via `math: 'always'`).

`birch-editor.js` depends on `birch-outline.js` via npm link (local file reference in package.json).

## Build Commands

### JavaScript (requires Node >= 22.13; `.nvmrc` says 24)

```bash
cd BirchOutline/birch-outline.js && npm run start   # esbuild --watch
cd BirchEditor/birch-editor.js && npm run start     # esbuild --watch
```

Per-package npm scripts: `typecheck` (tsc --noEmit), `lint` (eslint), `test` (mocha 12 + tsx), `bundle` (esbuild), `dist` (typecheck && lint && test && bundle — what javascript.sh runs). Bundles are unminified on purpose (readable crash logs).

The shipped bundles are the committed files `BirchOutline/BirchOutline.swift/Sources/BirchOutline/Resources/birchoutline.js` (a package resource) and `BirchEditor/BirchEditor.swift/Dependencies/bircheditor.js` (a resource of each app target, Mac and iOS). Next to each lives a committed `.sha256` manifest hashing the bundle and its inputs (`src/**`, tsconfig/esbuild config, package.json, package-lock.json). The `javascript.sh` build phase (first phase of every app target) verifies these: when manifests match, builds need no JS toolchain (this is the fresh-clone path); when JS sources have changed, it rebuilds via `npm run dist` (Node >= 22 from PATH or the newest nvm v22+ install), refreshes the bundles + manifests, and the changed files must be committed together with the source changes. If a rebuild is needed but Node/node_modules are missing or the build/tests fail, the Xcode build fails with an actionable error instead of silently shipping stale bundles.

### Xcode

Open `TaskPaper.xcworkspace`, or build from the command line:
```bash
xcodebuild -project TaskPaper/TaskPaper.xcodeproj -scheme "TaskPaper" build           # App Store
xcodebuild -project TaskPaper/TaskPaper.xcodeproj -scheme "TaskPaper Direct" build    # Direct sales (Paddle, Sparkle)
xcodebuild -project TaskPaper/TaskPaper.xcodeproj -scheme "TaskPaper Setapp" build    # Setapp
xcodebuild -project TaskPaperiOS/TaskPaperiOS.xcodeproj -scheme TaskPaperiOS -destination 'generic/platform=iOS Simulator' build
cd BirchEditor/BirchEditorCore && xcodebuild -scheme BirchEditorCore -destination 'generic/platform=iOS Simulator' build   # core on iOS
```

### Dependencies

- **SPM**: Sparkle 2.x, Paddle (`PaddleHQ/Mac-Framework-V4`, Direct target only), Setapp framework (resolved automatically by Xcode)
- **npm**: `npm install` in each JS package directory

### Release

WriteRoom's process: scripts in `TaskPaper/scripts/` (see `TaskPaper/scripts/RELEASE.md`), driven by `/taskpaper-release` in hogbaycontext. `prepare_release.sh` → `archive_release.sh` (Direct DMG, notarized, copied to `hogbaysoftware.com/src/taskpaper/releases/NNN.{dmg,md}`, GitHub release) → `archive_appstore.sh` → `archive_setapp.sh`. The website's `.generateAppCast2.js` writes the one Sparkle feed (`/taskpaper/releases/index.xml`); previews are its `preview` channel, opted into with Settings > "Include preview releases in updates". The app learns whether it is itself a preview from that feed (`PreviewRelease.status`, stored in `BIsPreviewRelease`).

## Testing

### JavaScript tests (Mocha 12 + Chai 6, TypeScript via tsx)
```bash
cd BirchOutline/birch-outline.js && npm test
cd BirchEditor/birch-editor.js && npm test
```
Test specs are in each package's `test/*-spec.ts`.

### Swift tests (XCTest; new tests use Swift Testing)
```bash
cd BirchOutline/BirchOutline.swift && swift test
xcodebuild -project TaskPaper/TaskPaper.xcodeproj -scheme "TaskPaper" test
```
Test files:
- `BirchOutline/BirchOutline.swift/Tests/BirchOutlineTests/` — Item, Outline, JavaScriptContext tests (`swift test`)
- `BirchEditor/BirchEditor.swift/BirchEditorTests/` — Document, Editor, Storage, StyleSheet tests
- `TaskPaper/TaskPaperTests/` — App-level tests (`AutomationTests.swift`: the automation server's request handling; `AppIntentsTests.swift`: every intent's `perform()`; `TaskPaperTests.swift`: Swift Testing suites for window teardown leaks, the async choice palette and preview status)

### CLI tests
```bash
TaskPaper/CLI/tests/run.sh          # file mode and MCP, against the Debug "TaskPaper Direct" build
TaskPaper/CLI/tests/run.sh --app    # also app mode, which launches that build
```

## Automation

One JSON-RPC-style method registry (`birch-outline.js/src/automation/`, editor methods in `birch-editor.js/src/automation.ts`) backs every automation surface. The `taskpaper` CLI (target `taskpaper-cli`, sources in `TaskPaper/CLI/`, embedded at `Contents/Helpers/taskpaper`) talks to the app over a Unix socket (`AutomationServer.swift`/`AutomationHost.swift`), or runs methods on closed files in its own JSContext; `taskpaper mcp` serves the same methods as MCP tools. See `TaskPaper/CLI/README.md`. App Intents (`TaskPaper/TaskPaper/AppIntents-*.swift`) are another front end: each intent builds params and calls `AutomationHost.handle`; `ItemEntity` ids encode the document key, item id and a stable item path. AppleScript's `automate method … with params …` (document command, `OutlineDocument.handleAutomateCommand`) runs the same methods through `AutomationHost.automate`. AppleScript values convert through `AppleScriptValue.swift`. `JSONSerialization` raises an Objective-C exception for non-JSON values; check `isValidJSONObject` first, since an exception unwinding through an async Swift frame corrupts task state and crashes later. The CLI target isn't named `taskpaper`: on a case-insensitive disk its build folder would collide with the `TaskPaper` target's.

## Key Conventions

- The JS layers are strict TypeScript (originally converted from CoffeeScript; conversion artifacts are gone), bundled by esbuild, typechecked by tsc, linted by eslint 9 (flat config). Inline `NOTE:` comments mark preserved live oddities and fixed latent bugs from the CoffeeScript era — read them before "fixing" odd-looking code
- Date parsing uses a PEG.js grammar (`date-time-parser.pegjs`); the generated parsers (`src/*-parser.js`) are checked in — regenerate with pegjs/peggy if the grammar changes
- Styling uses LESS (`TaskPaper/TaskPaper/Default.less`, `TaskPaper/TaskPaper/base-stylesheet.less`)
- AppleScript support is defined in `TaskPaper/TaskPaper/TaskPaper.sdef`
- Three distribution variants share plist files: `TaskPaper-Info.plist`, `TaskPaper-Direct-Info.plist`, `TaskPaper-Setapp-Info.plist`
- Version and build are `MARKETING_VERSION` and `CURRENT_PROJECT_VERSION` in the Xcode project; all three plists read them, and `prepare_release.sh` bumps them

## Todos

See `TODOS.md`.
