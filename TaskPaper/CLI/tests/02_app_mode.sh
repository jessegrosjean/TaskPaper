#!/bin/bash
# App mode: launches the TaskPaper.app that contains $TP with a scratch
# document, so it shows a window. run.sh runs this only with --app.

source "$(dirname "$0")/lib.sh"

APP="${TP%/Contents/Helpers/taskpaper}"
DOC=$(new_file app.taskpaper 'Inbox:\n\t- buy milk @today\n\t- call bob\nWork:\n\t- report @done\n')
OTHER=$(new_file other.taskpaper '- x\n')

osascript -e 'display notification "Testing the taskpaper CLI against a Debug TaskPaper" with title "Claude is driving"'
WAS_RUNNING=0
"$TP" document.list >/dev/null 2>&1 && WAS_RUNNING=1

echo "app mode: open"
out=$("$TP" document.open --path "$DOC")
expect_eq "document.open launches the app and opens the file" "app.taskpaper" "$(json "$out" 'r["name"]')"
DOC_ID=$(json "$out" 'r["id"]')
out=$("$TP" document.list)
expect_contains "document.list" "app.taskpaper" "$out"

echo "app mode: routing"
out=$("$TP" items.find --document "$DOC" --query '//milk')
MILK=$(json "$out" 'r["items"][0]["id"]')
out=$("$TP" items.update --document "$DOC" --items "$MILK" --appendText '!')
expect_eq "ids from one call work in the next (calls go to the app)" "- buy milk! @today" "$(json "$out" 'r["items"][0]["body"]')"
out=$("$TP" items.find --document "$DOC_ID" --query '//milk')
expect_eq "document by id" "$MILK" "$(json "$out" 'r["items"][0]["id"]')"
expect_eq "app changes aren't written until saved" "" "$(grep 'milk!' "$DOC")"

"$TP" items.create --document "$OTHER" --text '- y' >/dev/null
expect_eq "files the app doesn't have open use file mode" $'- x\n- y' "$(cat "$OTHER")"

echo "app mode: editor"
out=$("$TP" editor.update --document "$DOC" --focus /Work --filter '//@done')
expect_eq "focus" "Work" "$(json "$out" 'r["focused"]["text"]')"
expect_eq "filter" "//@done" "$(json "$out" 'r["filter"]')"
out=$("$TP" command.perform --document "$DOC" --name outline-editor:home)
expect_eq "command.perform" "True" "$(json "$out" 'str(r["completed"])')"
out=$("$TP" editor.get --document "$DOC")
expect_eq "home clears focus" "None" "$(json "$out" 'str(r["focused"])')"
"$TP" editor.update --document "$DOC" --select /Inbox/bob >/dev/null
out=$("$TP" items.update --document "$DOC" --items @selection --done true)
expect_contains "@selection" "- call bob @done" "$(json "$out" 'r["items"][0]["body"]')"
out=$("$TP" editor.evaluateScript --document "$DOC" --script '(editor) => editor.outline.evaluateItemPath("/project *").length')
expect_eq "editor.evaluateScript" "2" "$(json "$out" 'r["result"]')"

echo "app mode: mcp"
args="{\"document\":\"$DOC\"}"
request="{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"taskpaper_editor_get\",\"arguments\":$args}}"
out=$(printf '%s\n' "$request" | "$TP" mcp)
expect_eq "mcp tools reach the app" "False" "$(json "$out" 'str(r["result"].get("isError", False))')"
expect_contains "with editor state" "displayedCount" "$out"

echo "app mode: save and close"
"$TP" document.save --document "$DOC" >/dev/null
expect_contains "save writes the app's changes" "- buy milk! @today" "$(cat "$DOC")"
expect_exit "close a file that isn't open" 1 "$TP" document.close --document "$OTHER"
"$TP" editor.get --document "$OTHER" >/dev/null
expect_contains "editor methods open closed files" "other.taskpaper" "$("$TP" document.list)"
"$TP" document.close --document "$OTHER" >/dev/null
"$TP" document.close --document "$DOC" >/dev/null
out=$("$TP" document.list)
expect_eq "closed" "0" "$(json "$out" 'len([d for d in r["documents"] if d["path"] and "taskpaper-cli-tests" in d["path"]])')"

echo "app mode: refuses other copies of the CLI"
FAKE="$WORK/Fake.app/Contents"
mkdir -p "$FAKE/Helpers" "$FAKE/Resources"
cp "$APP/Contents/Info.plist" "$FAKE/"
cp "$APP/Contents/Resources/bircheditor.js" "$FAKE/Resources/"
cp "$TP" "$FAKE/Helpers/taskpaper"
err=$("$FAKE/Helpers/taskpaper" document.list 2>&1)
expect_contains "refused" "refused the connection" "$err"

[ "$WAS_RUNNING" -eq 1 ] || osascript -e "tell application \"$APP\" to quit"
osascript -e 'display notification "taskpaper CLI app-mode tests finished" with title "Claude is done driving"'
finish
