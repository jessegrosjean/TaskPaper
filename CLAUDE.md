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

- **Carthage**: `carthage update --platform macOS` (Paddle for licensing)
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
cd BirchOutline/birch-outline.js && npm test
cd BirchEditor/birch-editor.js && npm test
```
Test specs are in each package's `test/*-spec.ts`.

### Swift tests (XCTest)
```bash
xcodebuild -project TaskPaper.xcodeproj -scheme "TaskPaper" test
```
Test files:
- `BirchOutline/BirchOutline.swift/Common/Tests/` — Item, Outline, JavaScriptContext tests
- `BirchEditor/BirchEditor.swift/BirchEditorTests/` — Document, Editor, Storage, StyleSheet tests
- `TaskPaperTests/` — App-level tests (`AutomationTests.swift`: the automation server's request handling; `AppIntentsTests.swift`: every intent's `perform()`)

### CLI tests
```bash
CLI/tests/run.sh          # file mode and MCP, against the Debug "TaskPaper Direct" build
CLI/tests/run.sh --app    # also app mode, which launches that build
```

## Automation

One JSON-RPC-style method registry (`birch-outline.js/src/automation/`, editor methods in `birch-editor.js/src/automation.ts`) backs every automation surface. The `taskpaper` CLI (target `taskpaper-cli`, sources in `CLI/`, embedded at `Contents/Helpers/taskpaper`) talks to the app over a Unix socket (`AutomationServer.swift`/`AutomationHost.swift`), or runs methods on closed files in its own JSContext; `taskpaper mcp` serves the same methods as MCP tools. See `CLI/README.md`. App Intents (`TaskPaper/AppIntents-*.swift`) are another front end: each intent builds params and calls `AutomationHost.handle`; `ItemEntity` ids encode the document key, item id and a stable item path. AppleScript's `automate method … with params …` (document command, `OutlineDocument.handleAutomateCommand`) runs the same methods through `AutomationHost.automate`. The vendored AEM codecs (`BirchEditor.swift/aem`, manual retain/release) raise Objective-C exceptions, as does `JSONSerialization` for non-JSON values; keep those calls out of async code or guard them, since an exception unwinding through an async Swift frame corrupts task state and crashes later. The CLI target isn't named `taskpaper`: on a case-insensitive disk its build folder would collide with the `TaskPaper` target's.

## Key Conventions

- The JS layers are strict TypeScript (originally converted from CoffeeScript; conversion artifacts are gone), bundled by esbuild, typechecked by tsc, linted by eslint 9 (flat config). Inline `NOTE:` comments mark preserved live oddities and fixed latent bugs from the CoffeeScript era — read them before "fixing" odd-looking code
- Date parsing uses a PEG.js grammar (`date-time-parser.pegjs`); the generated parsers (`src/*-parser.js`) are checked in — regenerate with pegjs/peggy if the grammar changes
- Styling uses LESS (`TaskPaper/Default.less`, `TaskPaper/base-stylesheet.less`)
- AppleScript support is defined in `TaskPaper/TaskPaper.sdef`
- Three distribution variants share plist files: `TaskPaper-Info.plist`, `TaskPaper-Direct-Info.plist`, `TaskPaper-Setapp-Info.plist`
- Version is set via `MARKETING_VERSION` in the Xcode project; bundle version is hardcoded in `build.sh`

## Todos

See `TODOS.md`.
