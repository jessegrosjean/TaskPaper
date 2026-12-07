# Shared helpers for the taskpaper CLI tests. Sourced by each test script,
# which runs with TP set to the CLI inside a built TaskPaper.app.

set -u

: "${TP:?TP must point at TaskPaper.app/Contents/Helpers/taskpaper}"

FAILURES=0
TESTS=0
WORK="$(mktemp -d "${TMPDIR:-/tmp}/taskpaper-cli-tests.XXXXXX")"
trap 'mv "$WORK" "$HOME/.Trash/$(basename "$WORK")" 2>/dev/null' EXIT

pass() { TESTS=$((TESTS + 1)); }
fail() { TESTS=$((TESTS + 1)); FAILURES=$((FAILURES + 1)); echo "  FAIL: $1" >&2; }

# expect_eq <description> <expected> <actual>
expect_eq() {
    if [ "$2" = "$3" ]; then pass; else fail "$1"$'\n    expected: '"$2"$'\n    actual:   '"$3"; fi
}

# expect_contains <description> <needle> <haystack>
expect_contains() {
    case "$3" in
        *"$2"*) pass ;;
        *) fail "$1"$'\n    missing: '"$2"$'\n    in:      '"$3" ;;
    esac
}

# expect_exit <description> <expected code> <command...>
expect_exit() {
    local description="$1" expected="$2"
    shift 2
    "$@" >/dev/null 2>&1
    expect_eq "$description (exit code)" "$expected" "$?"
}

# json <json> <python expression over `r`>: prints the expression's value.
json() {
    /usr/bin/python3 -c 'import json, sys; r = json.loads(sys.argv[1]); v = eval(sys.argv[2]); print(v if isinstance(v, str) else json.dumps(v))' "$1" "$2"
}

# new_file <name> <content>: writes a scratch file and prints its path.
new_file() {
    printf '%b' "$2" > "$WORK/$1"
    echo "$WORK/$1"
}

finish() {
    echo "  $TESTS checks, $FAILURES failed"
    [ "$FAILURES" -eq 0 ]
}
