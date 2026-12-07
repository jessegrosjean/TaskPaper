#!/bin/bash

# The App Store build: archive the "TaskPaper" scheme (Release), smoke-test the archived app,
# then export with ExportOptions-AppStore.plist, which uploads to App Store Connect.
#
#     ./TaskPaper/scripts/archive_appstore.sh                # archive and upload
#     ./TaskPaper/scripts/archive_appstore.sh --export-only  # archive and write a local .pkg

set -e
set -o pipefail

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
. "$SCRIPT_DIR/release_config.sh"
: "${RELEASE_ARCHS:?release_config.sh did not define RELEASE_ARCHS}"
PROJECT_ROOT="$SCRIPT_DIR/../.."
SRCROOT="$PROJECT_ROOT/TaskPaper"
WORKSPACE_FILE="$PROJECT_ROOT/TaskPaper.xcworkspace"
SCHEME="TaskPaper"
PRODUCT_NAME="TaskPaper"

DESTINATION="upload"
case "${1:-}" in
    "") ;;
    --export-only) DESTINATION="export" ;;
    *) echo "usage: archive_appstore.sh [--export-only]" >&2; exit 2 ;;
esac

cd "$PROJECT_ROOT"

if ! git diff-index --quiet HEAD --; then
    echo "❌ Uncommitted changes. The App Store build must come from the same commit as the direct one."
    exit 1
fi

EXPORT_PATH="/tmp/$PRODUCT_NAME-AppStore-$(uuidgen)"
mkdir -p "$EXPORT_PATH"
exec > >(tee "$EXPORT_PATH/archive_appstore.log") 2>&1

ARCHIVE_PATH="$HOME/Library/Developer/Xcode/Archives/$(date +%Y-%m-%d)/TaskPaper App Store $(date +%m-%d-%y,\ %l.%M\ %p).xcarchive"
APP_PATH="$ARCHIVE_PATH/Products/Applications/$PRODUCT_NAME.app"
INFOPLIST_PATH="$APP_PATH/Contents/Info.plist"

echo "📦 Archiving $SCHEME to: $ARCHIVE_PATH"
# ARCHS names the release slices explicitly; the smoke tests fail if any binary lacks one.
xcodebuild archive \
    -workspace "$WORKSPACE_FILE" \
    -scheme "$SCHEME" \
    -configuration Release \
    -skipMacroValidation \
    -archivePath "$ARCHIVE_PATH" \
    ARCHS="$RELEASE_ARCHS"
echo "✅ Archive succeeded"
echo ""

# ============================================
# Smoke Tests
# ============================================

echo "🧪 Running smoke tests..."

if [ ! -d "$APP_PATH/Contents/MacOS" ]; then
    echo "❌ App bundle structure invalid: $APP_PATH"
    exit 1
fi
echo "✅ App bundle structure valid"

# The reverse of post_archive.sh.
if [ -e "$APP_PATH/Contents/Frameworks/Sparkle.framework" ]; then
    echo "❌ Sparkle.framework is embedded — App Review rejects a self-updating app"
    exit 1
fi
echo "✅ No Sparkle.framework"

if [ -e "$APP_PATH/Contents/Frameworks/Paddle.framework" ]; then
    echo "❌ Paddle.framework is embedded — App Store purchases go through Apple"
    exit 1
fi
echo "✅ No Paddle.framework"

# App Store Connect rejects an upload if any executable lacks the sandbox entitlement, the
# embedded `taskpaper` command line tool included.
UNSANDBOXED=""
while IFS= read -r -d '' f; do
    if file -b "$f" | grep -q "Mach-O.*executable"; then
        if ! codesign -d --entitlements - --xml "$f" 2>/dev/null | grep -q "com.apple.security.app-sandbox"; then
            UNSANDBOXED="$UNSANDBOXED$f"$'\n'
        fi
    fi
done < <(find "$APP_PATH" -type f -perm +111 -print0)
if [ -n "$UNSANDBOXED" ]; then
    echo "❌ Executables without the app-sandbox entitlement:"
    printf "%s" "$UNSANDBOXED" | sed 's/^/   - /'
    exit 1
fi
echo "✅ Every executable is sandboxed"

# A binary missing a slice fails to load on the Macs it leaves out.
THIN=""
while IFS= read -r -d '' f; do
    archs=$(lipo -archs "$f" 2>/dev/null) || continue
    for arch in $RELEASE_ARCHS; do
        case " $archs " in *" $arch "*) ;; *) THIN="$THIN$f ($archs)"$'\n'; break ;; esac
    done
done < <(find "$APP_PATH" -type f -perm +111 -print0)
if [ -n "$THIN" ]; then
    echo "❌ Binaries missing one of $RELEASE_ARCHS:"
    printf "%s" "$THIN" | sed 's/^/   - /'
    exit 1
fi
echo "✅ Every binary has $RELEASE_ARCHS"

SHORT_VERSION_STRING=$(/usr/libexec/PlistBuddy -c "Print CFBundleShortVersionString" "$INFOPLIST_PATH")
VERSION_STRING=$(/usr/libexec/PlistBuddy -c "Print CFBundleVersion" "$INFOPLIST_PATH")
echo "✅ Version: $SHORT_VERSION_STRING (Build $VERSION_STRING)"

# ============================================
# Export (and upload)
# ============================================

EXPORT_OPTIONS="$EXPORT_PATH/ExportOptions.plist"
cp "$SRCROOT/ExportOptions-AppStore.plist" "$EXPORT_OPTIONS"
plutil -replace destination -string "$DESTINATION" "$EXPORT_OPTIONS"

if [ "$DESTINATION" = "upload" ]; then
    echo "🚀 Exporting and uploading to App Store Connect..."
else
    echo "📤 Exporting a local .pkg (no upload)..."
fi

/usr/bin/xcodebuild -exportArchive \
    -archivePath "$ARCHIVE_PATH" \
    -exportOptionsPlist "$EXPORT_OPTIONS" \
    -exportPath "$EXPORT_PATH" \
    -allowProvisioningUpdates

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
if [ "$DESTINATION" = "upload" ]; then
    echo "✅ Uploaded $PRODUCT_NAME $SHORT_VERSION_STRING ($VERSION_STRING) to App Store Connect"
else
    echo "✅ Exported $PRODUCT_NAME $SHORT_VERSION_STRING ($VERSION_STRING)"
fi
echo "  Archive: $ARCHIVE_PATH"
echo "  Output:  $EXPORT_PATH"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
