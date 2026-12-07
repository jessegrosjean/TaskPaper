#!/bin/bash
# Runs the taskpaper CLI tests against a built app.
#
#   CLI/tests/run.sh [--app] [path/to/TaskPaper.app]
#
# Without a path, uses the Debug "TaskPaper Direct" build. File-mode tests
# always run; --app also runs the app-mode tests, which launch the app.

set -u
cd "$(dirname "$0")"

RUN_APP=0
APP=""
for argument in "$@"; do
    case "$argument" in
        --app) RUN_APP=1 ;;
        *) APP="$argument" ;;
    esac
done

if [ -z "$APP" ]; then
    PRODUCTS=$(xcodebuild -workspace ../../../TaskPaper.xcworkspace -scheme "TaskPaper Direct" -configuration Debug -showBuildSettings 2>/dev/null | awk '/ BUILT_PRODUCTS_DIR /{print $3}')
    APP="$PRODUCTS/TaskPaper.app"
fi
export TP="$APP/Contents/Helpers/taskpaper"
# Debug builds are coverage-instrumented; don't leave default.profraw files behind.
export LLVM_PROFILE_FILE=/dev/null
[ -x "$TP" ] || { echo "error: no CLI at $TP; build the app first" >&2; exit 2; }

status=0
for test in [0-9][0-9]_*.sh; do
    if [ "$test" = "02_app_mode.sh" ] && [ "$RUN_APP" -eq 0 ]; then
        echo "$test: skipped (pass --app to launch TaskPaper)"
        continue
    fi
    echo "$test"
    bash "$test" || status=1
done
exit $status
