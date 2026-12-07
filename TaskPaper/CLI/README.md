# taskpaper

A command-line tool for TaskPaper's automation methods, embedded in each app
variant at `TaskPaper.app/Contents/Helpers/taskpaper`.

```
taskpaper <method> [--option value ...] [--document <path|id>] [--params <json|->] [--raw]
taskpaper methods
taskpaper help <method>
```

To put `taskpaper` on your PATH, choose TaskPaper > Install Command Line
Tool…, which shows (and copies) the command that links
`/usr/local/bin/taskpaper` to the app's copy.

Every method comes from the JS automation registry
(`BirchOutline/birch-outline.js/src/automation/`, plus the editor methods in
`BirchEditor/birch-editor.js/src/automation.ts`), so a method added there is
a command here with no CLI changes. Options are parsed from each method's
params schema; results print as JSON. `taskpaper itemPath.check --raw` prints
the item path guide.

## MCP

`taskpaper mcp` runs a [Model Context Protocol](https://modelcontextprotocol.io)
server on stdin/stdout, with a tool per method (`items.find` becomes
`taskpaper_items_find`) routed exactly like CLI calls. Tool annotations mark
read-only and destructive methods; the server's instructions explain
documents, item refs and item paths to the client.

```bash
claude mcp add taskpaper -- /Applications/TaskPaper.app/Contents/Helpers/taskpaper mcp
```

Claude Desktop (`~/Library/Application Support/Claude/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "taskpaper": {
      "command": "/Applications/TaskPaper.app/Contents/Helpers/taskpaper",
      "args": ["mcp"]
    }
  }
}
```

## Where calls run

- **In the app**, over a Unix socket (newline-delimited JSON-RPC 2.0), when
  the app has the target document open, when the target is a document id or
  the frontmost document, and for methods that need the app (`editor.*`,
  `command.*`, `document.*`).
- **In the CLI**, for a `--document <path>` the app doesn't have open. The CLI
  loads the app's `bircheditor.js` into its own JavaScriptCore context, runs
  the method, and writes the file back if it changed, keeping its permissions
  and extended attributes.
- `itemPath.check` and `automation.describe` always run in the CLI.

Item ids are only valid while the app keeps a document loaded, and a file
reload creates new ones. That's why calls on an open document always go
through the app. Item paths (`/Inbox/milk`) and `--query` work in both places.

The CLI opens files in the app through Launch Services, never by sending a
path: the App Store build is sandboxed and can only read files given to it
that way.

## Socket and security

| Variant | Socket |
|---|---|
| App Store (sandboxed) | `~/Library/Containers/<bundle id>/Data/cli.sock` |
| Direct, Setapp | `~/Library/Application Support/<bundle id>/cli.sock` |

The app (`AutomationServer.swift`) accepts only its own embedded CLI: the peer
must run `Contents/Helpers/taskpaper` from the same app bundle and be signed
with identifier `com.hogbaysoftware.TaskPaper3.taskpaper` by the app's team. A
copy of the CLI elsewhere is refused. The CLI itself isn't sandboxed (as with
BBEdit's and Bike's), which lets it use Launch Services and edit files
directly.

## Code

| File | Role |
|---|---|
| `BirchEditor/BirchEditor.swift/BirchEditor/AutomationProtocol.swift` | Shared by app and CLI: socket paths, error codes, host method schemas, `AutomationScript` (the JS registry in a JSContext) |
| `BirchEditor/BirchEditor.swift/BirchEditor/AutomationHost.swift` | App: resolves `document`, implements `document.*`, dispatches to the editor |
| `BirchEditor/BirchEditor.swift/BirchEditor/AutomationServer.swift` | App: socket server and peer verification |
| `CLI/Sources/taskpaper/` | The `taskpaper-cli` target: argument parsing, routing, client, file mode, MCP server (`MCPServer.swift`) |

## Tests

```bash
CLI/tests/run.sh                 # file mode and MCP, against the Debug "TaskPaper Direct" build
CLI/tests/run.sh --app           # also app mode: launches that TaskPaper and opens scratch files
CLI/tests/run.sh --app path/to/TaskPaper.app
```

App-level request handling is covered by `TaskPaperTests/AutomationTests.swift`.
