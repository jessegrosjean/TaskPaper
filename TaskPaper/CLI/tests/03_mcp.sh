#!/bin/bash
# `taskpaper mcp`: MCP over stdio. Uses file mode, so it doesn't need the app.

source "$(dirname "$0")/lib.sh"

DOC=$(new_file mcp.taskpaper 'Inbox:\n\t- buy milk @today\n')

# mcp <message JSON>...: sends the messages in one session; prints responses as a JSON array.
mcp() {
    printf '%s\n' "$@" | "$TP" mcp | /usr/bin/python3 -c 'import json, sys; print(json.dumps([json.loads(line) for line in sys.stdin]))'
}

# Build JSON arguments in a variable first: /bin/bash 3.2 brace-expands
# quoted {a,b} arguments inside "$(...)".
call() { # call <id> <tool> <arguments JSON>
    printf '{"jsonrpc":"2.0","id":%s,"method":"tools/call","params":{"name":"%s","arguments":%s}}' "$1" "$2" "$3"
}

INIT='{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"tests","version":"1"}}}'
INITIALIZED='{"jsonrpc":"2.0","method":"notifications/initialized"}'

echo "mcp: lifecycle"
out=$(mcp "$INIT" "$INITIALIZED" '{"jsonrpc":"2.0","id":2,"method":"ping"}')
expect_eq "notifications get no response" "2" "$(json "$out" 'len(r)')"
expect_eq "echoes a supported protocol version" "2025-06-18" "$(json "$out" 'r[0]["result"]["protocolVersion"]')"
expect_eq "server name" "taskpaper" "$(json "$out" 'r[0]["result"]["serverInfo"]["name"]')"
expect_contains "instructions" "item path" "$(json "$out" 'r[0]["result"]["instructions"]')"
expect_eq "tools capability" "False" "$(json "$out" 'str(r[0]["result"]["capabilities"]["tools"]["listChanged"])')"
expect_eq "ping" "{}" "$(json "$out" 'r[1]["result"]')"
out=$(mcp '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"1999-01-01"}}')
expect_eq "falls back to its newest version" "2025-11-25" "$(json "$out" 'r[0]["result"]["protocolVersion"]')"

echo "mcp: tools/list"
out=$(mcp "$INIT" '{"jsonrpc":"2.0","id":2,"method":"tools/list"}')
TOOLS=$(json "$out" 'r[1]["result"]["tools"]')
method_count=$("$TP" methods | wc -l | tr -d ' ')
expect_eq "a tool per method except automation.describe" "$((method_count - 1))" "$(json "$TOOLS" 'len(r)')"
expect_eq "tool names are valid for Claude" "[]" "$(json "$TOOLS" '[t["name"] for t in r if len(t["name"]) > 64 or not __import__("re").fullmatch(r"[a-zA-Z0-9_-]+", t["name"])]')"
expect_eq "input schemas are objects" "[]" "$(json "$TOOLS" '[t["name"] for t in r if t["inputSchema"].get("type") != "object"]')"
expect_eq "find is read-only" "True" "$(json "$TOOLS" 'str([t for t in r if t["name"] == "taskpaper_items_find"][0]["annotations"]["readOnlyHint"])')"
expect_eq "delete is destructive" "True" "$(json "$TOOLS" 'str([t for t in r if t["name"] == "taskpaper_items_delete"][0]["annotations"]["destructiveHint"])')"
expect_eq "editor.update isn't read-only" "False" "$(json "$TOOLS" 'str([t for t in r if t["name"] == "taskpaper_editor_update"][0]["annotations"]["readOnlyHint"])')"

AJV_DIR="$(cd "$(dirname "$0")/../../../BirchOutline/birch-outline.js" && pwd)/node_modules/ajv"
if command -v node >/dev/null && [ -d "$AJV_DIR" ]; then
    invalid=$(echo "$TOOLS" | node -e '
        const Ajv = require(process.argv[1]); const ajv = new Ajv();
        const tools = JSON.parse(require("fs").readFileSync(0, "utf8"));
        console.log(JSON.stringify(tools.filter((t) => !ajv.validateSchema(t.inputSchema)).map((t) => t.name)));
    ' "$AJV_DIR")
    expect_eq "input schemas are valid JSON Schema" "[]" "$invalid"
else
    echo "  (skipped schema validation: node or ajv not found)"
fi

echo "mcp: tools/call"
args="{\"document\":\"$DOC\",\"query\":\"//@today\"}"
out=$(mcp "$INIT" "$(call 2 taskpaper_items_find "$args")")
expect_eq "structured result" "buy milk" "$(json "$out" 'r[1]["result"]["structuredContent"]["items"][0]["text"]')"
expect_eq "text result" "buy milk" "$(json "$out" '__import__("json").loads(r[1]["result"]["content"][0]["text"])["items"][0]["text"]')"
args="{\"document\":\"$DOC\",\"parent\":\"/Inbox\",\"text\":\"- call bob @due(2026-10-20)\"}"
out=$(mcp "$INIT" "$(call 2 taskpaper_items_create "$args")")
expect_contains "create writes the file" $'\t- call bob @due(2026-10-20)' "$(cat "$DOC")"
out=$(mcp "$INIT" "$(call 2 taskpaper_itemPath_check '{}')")
expect_contains "item path guide" "Examples:" "$(json "$out" 'r[1]["result"]["structuredContent"]["guide"]')"

echo "mcp: errors"
args="{\"document\":\"$DOC\",\"query\":\"//(\"}"
out=$(mcp "$INIT" "$(call 2 taskpaper_items_find "$args")")
expect_eq "method errors are tool errors" "True" "$(json "$out" 'str(r[1]["result"]["isError"])')"
expect_contains "with the message" "Invalid item path" "$(json "$out" 'r[1]["result"]["content"][0]["text"]')"
args="{\"document\":\"$DOC\",\"qurey\":\"x\"}"
out=$(mcp "$INIT" "$(call 2 taskpaper_items_find "$args")")
expect_contains "invalid arguments" "not a known parameter" "$(json "$out" 'r[1]["result"]["content"][0]["text"]')"
out=$(mcp "$INIT" "$(call 2 taskpaper_frob '{}')")
expect_contains "unknown tool" "Unknown tool" "$(json "$out" 'r[1]["result"]["content"][0]["text"]')"
out=$(mcp "$INIT" '{"jsonrpc":"2.0","id":2,"method":"resources/list"}' 'not json')
expect_eq "unknown method" "-32601" "$(json "$out" 'r[1]["error"]["code"]')"
expect_eq "parse error" "-32700" "$(json "$out" 'r[2]["error"]["code"]')"

finish
