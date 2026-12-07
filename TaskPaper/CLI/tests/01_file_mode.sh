#!/bin/bash
# File mode: calls on files TaskPaper doesn't have open run inside the CLI.

source "$(dirname "$0")/lib.sh"

TODO=$(new_file todo.taskpaper 'Inbox:\n\t- buy milk @today\n\t- call bob\nWork:\n\t- report @done(2026-10-10)\n')
xattr -w com.taskpaper.outline.metadata '{"k":1}' "$TODO"
chmod 640 "$TODO"

echo "file mode: reading"
out=$("$TP" items.find --document "$TODO" --query '//@today')
expect_eq "find by item path" "buy milk" "$(json "$out" 'r["items"][0]["text"]')"
expect_eq "find reports total" "1" "$(json "$out" 'r["total"]')"
out=$("$TP" items.find --document "$TODO" --type task --done false)
expect_eq "find with filters" '["buy milk", "call bob"]' "$(json "$out" '[i["text"] for i in r["items"]]')"
out=$("$TP" items.get --document "$TODO" --items /Inbox --relation children)
expect_eq "get children by path ref" "2" "$(json "$out" 'len(r["items"])')"
out=$("$TP" tags.list --document "$TODO")
expect_eq "list tags" '["done", "today"]' "$(json "$out" '[t["name"] for t in r["tags"]]')"
expect_eq "getText --raw" "$(cat "$TODO")" "$("$TP" outline.getText --document "$TODO" --raw)"

echo "file mode: relative paths"
out=$(cd "$WORK" && "$TP" items.find --document todo.taskpaper --query '//bob')
expect_eq "relative document path" "call bob" "$(json "$out" 'r["items"][0]["text"]')"

echo "file mode: changing"
before=$(stat -f %m "$TODO")
"$TP" items.find --document "$TODO" >/dev/null
expect_eq "reads don't rewrite the file" "$before" "$(stat -f %m "$TODO")"

"$TP" items.update --document "$TODO" --items /Inbox/bob --done true --setTags due=2026-10-20 --setTags flag >/dev/null
bob=$(grep 'call bob' "$TODO")
expect_contains "update writes the file: due" "@due(2026-10-20)" "$bob"
expect_contains "update writes the file: flag" "@flag" "$bob"
expect_contains "update writes the file: done" "@done" "$bob"
"$TP" items.create --document "$TODO" --parent /Inbox --text '- new task' >/dev/null
expect_contains "create under a parent" $'\t- new task\nWork:' "$(cat "$TODO")"
"$TP" items.create --document "$TODO" --text 'Home:' >/dev/null
expect_eq "create last keeps the trailing newline" $'Home:' "$(tail -n 1 "$TODO")"
expect_eq "file still ends with a newline" "" "$(tail -c 1 "$TODO")"
"$TP" items.move --document "$TODO" --items /Inbox/milk --parent /Home >/dev/null
expect_contains "move" $'Home:\n\t- buy milk @today' "$(cat "$TODO")"
"$TP" items.delete --document "$TODO" --query '/Inbox/new' >/dev/null
expect_eq "delete" "" "$(grep 'new task' "$TODO")"
out=$("$TP" outline.archiveDone --document "$TODO")
expect_eq "archive done" "2" "$(json "$out" 'r["count"]')"
expect_contains "archive project" $'Archive:\n\t- call bob' "$(cat "$TODO")"
out=$("$TP" script.evaluate --document "$TODO" --script '(outline, input) => outline.evaluateItemPath(input).map((each) => each.bodyContentString)' --input '"/project *"')
expect_eq "script.evaluate" '["Inbox", "Work", "Home", "Archive"]' "$(json "$out" 'r["result"]')"

echo "file mode: file metadata"
expect_eq "keeps extended attributes" '{"k":1}' "$(xattr -p com.taskpaper.outline.metadata "$TODO")"
expect_eq "keeps permissions" "640" "$(stat -f %Lp "$TODO")"

echo "file mode: --params"
out=$(echo '{"query": "//@today", "limit": 1}' | "$TP" items.find --document "$TODO" --params -)
expect_eq "params from stdin" "1" "$(json "$out" 'len(r["items"])')"
out=$("$TP" items.find --document "$TODO" --params '{"type": "project"}' --limit 1)
expect_eq "flags combine with --params" "1" "$(json "$out" 'len(r["items"])')"

echo "file mode: item paths without a document"
out=$("$TP" itemPath.check --query '//@due <[d] today')
expect_eq "valid item path" "True" "$(json "$out" 'str(r["valid"])')"
out=$("$TP" itemPath.check --query '//(')
expect_eq "invalid item path column" "4" "$(json "$out" 'r["error"]["column"]')"
expect_contains "guide" "Examples:" "$("$TP" itemPath.check --raw | head -100)"

echo "file mode: text bundles"
BUNDLE="$WORK/notes.taskpaperd"
mkdir -p "$BUNDLE/assets"
printf '{"version":2,"type":"com.taskpaper.text"}' > "$BUNDLE/info.json"
printf 'Photos:\n\t- ./assets/a.png\n' > "$BUNDLE/text.taskpaper"
printf 'png' > "$BUNDLE/assets/a.png"
out=$("$TP" items.find --document "$BUNDLE" --type project)
expect_eq "find in a bundle" "Photos" "$(json "$out" 'r["items"][0]["text"]')"
"$TP" items.create --document "$BUNDLE" --parent /Photos --text '- new' >/dev/null
expect_eq "create writes the bundle's text" $'Photos:\n\t- ./assets/a.png\n\t- new' "$(cat "$BUNDLE/text.taskpaper")"
expect_eq "bundle assets untouched" "png" "$(cat "$BUNDLE/assets/a.png")"
expect_eq "bundle info untouched" '{"version":2,"type":"com.taskpaper.text"}' "$(cat "$BUNDLE/info.json")"

echo "file mode: errors"
expect_exit "unknown method" 2 "$TP" items.frob
expect_exit "unknown option" 2 "$TP" items.find --document "$TODO" --qurey x
expect_exit "bad number" 2 "$TP" items.find --document "$TODO" --limit ten
expect_exit "invalid query" 1 "$TP" items.find --document "$TODO" --query '//('
expect_exit "missing item" 1 "$TP" items.update --document "$TODO" --items /Nope --done true
expect_exit "missing file" 1 "$TP" items.find --document "$WORK/missing.taskpaper"
err=$("$TP" items.find --document "$TODO" --query '//(' 2>&1)
expect_contains "error message" "Invalid item path" "$err"

echo "file mode: help"
expect_contains "usage" "taskpaper <method>" "$("$TP" help)"
expect_contains "method help" "--done <" "$("$TP" help items.update)"
expect_contains "methods marks app-only" "editor.get" "$("$TP" methods)"

finish
