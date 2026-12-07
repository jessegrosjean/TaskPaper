#!/bin/bash

# The Setapp build: archive the "TaskPaper Setapp" scheme, export it Developer ID signed,
# smoke-test it, notarize and staple the app, then zip it with Setapp's icon for upload in
# the Setapp developer portal (there's no CLI).
#
#     ./TaskPaper/scripts/archive_setapp.sh

set -e
set -o pipefail

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
. "$SCRIPT_DIR/release_config.sh"
: "${NOTARY_PROFILE:?release_config.sh did not define NOTARY_PROFILE}"
: "${RELEASE_ARCHS:?release_config.sh did not define RELEASE_ARCHS}"
PROJECT_ROOT="$SCRIPT_DIR/../.."
SRCROOT="$PROJECT_ROOT/TaskPaper"
WORKSPACE_FILE="$PROJECT_ROOT/TaskPaper.xcworkspace"
SCHEME="TaskPaper Setapp"
PRODUCT_NAME="TaskPaper"

cd "$PROJECT_ROOT"

if ! git diff-index --quiet HEAD --; then
    echo "❌ Uncommitted changes. The Setapp build must come from the same commit as the direct one."
    exit 1
fi

EXPORT_PATH="/tmp/$PRODUCT_NAME-Setapp-$(uuidgen)"
mkdir -p "$EXPORT_PATH"
exec > >(tee "$EXPORT_PATH/archive_setapp.log") 2>&1

ARCHIVE_PATH="$HOME/Library/Developer/Xcode/Archives/$(date +%Y-%m-%d)/TaskPaper Setapp $(date +%m-%d-%y,\ %l.%M\ %p).xcarchive"
APP_PATH="$EXPORT_PATH/$PRODUCT_NAME.app"
INFOPLIST_PATH="$APP_PATH/Contents/Info.plist"

echo "📦 Archiving $SCHEME to: $ARCHIVE_PATH"
xcodebuild archive \
    -workspace "$WORKSPACE_FILE" \
    -scheme "$SCHEME" \
    -configuration Release \
    -skipMacroValidation \
    -archivePath "$ARCHIVE_PATH" \
    ARCHS="$RELEASE_ARCHS"
echo "✅ Archive succeeded"
echo ""

/usr/bin/xcodebuild -exportArchive \
    -archivePath "$ARCHIVE_PATH" \
    -exportOptionsPlist "$SRCROOT/ExportOptions.plist" \
    -exportPath "$EXPORT_PATH" \
    -allowProvisioningUpdates

# ============================================
# Smoke Tests
# ============================================

echo "🧪 Running smoke tests..."

if [ ! -d "$APP_PATH/Contents/MacOS" ]; then
    echo "❌ App bundle structure invalid: $APP_PATH"
    exit 1
fi
echo "✅ App bundle structure valid"

# Captured first: under pipefail, grep -q exiting early fails codesign with SIGPIPE.
SIGNING_INFO=$(codesign -dvv "$APP_PATH" 2>&1)
if echo "$SIGNING_INFO" | grep -q "Developer ID Application"; then
    echo "✅ App is Developer ID signed"
else
    echo "❌ App signing verification failed"
    exit 1
fi

BUNDLE_ID=$(/usr/libexec/PlistBuddy -c "Print CFBundleIdentifier" "$INFOPLIST_PATH")
if [ "$BUNDLE_ID" != "com.hogbaysoftware.TaskPaper3-setapp" ]; then
    echo "❌ Bundle ID is $BUNDLE_ID, not com.hogbaysoftware.TaskPaper3-setapp"
    exit 1
fi
echo "✅ Bundle ID: $BUNDLE_ID"

# Setapp updates and licenses the app itself.
for framework in Sparkle Paddle; do
    if [ -e "$APP_PATH/Contents/Frameworks/$framework.framework" ]; then
        echo "❌ $framework.framework is embedded in the Setapp build"
        exit 1
    fi
done
echo "✅ No Sparkle or Paddle"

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
echo ""

# ============================================
# Notarize and Staple
# ============================================

# notarytool takes a zip, but the ticket is stapled to the app itself.
NOTARIZE_ZIP="$EXPORT_PATH/$PRODUCT_NAME-notarize.zip"
/usr/bin/ditto -c -k --keepParent "$APP_PATH" "$NOTARIZE_ZIP"

echo "Submitting the app for notarization..."
xcrun notarytool submit \
    -p "$NOTARY_PROFILE" \
    --wait \
    --timeout 2h \
    "$NOTARIZE_ZIP"
rm "$NOTARIZE_ZIP"

xcrun stapler staple "$APP_PATH"
echo "✅ Notarized and stapled"
echo ""

# ============================================
# Setapp Package
# ============================================

# Setapp wants a zip of a folder holding the app and its icon.
PACKAGE_DIR="$EXPORT_PATH/Setapp/$PRODUCT_NAME"
mkdir -p "$PACKAGE_DIR"
mv "$APP_PATH" "$PACKAGE_DIR/"   # mv, not cp -R, which can break the signature
cp "$SRCROOT/TaskPaper/SetappAppIcon.png" "$PACKAGE_DIR/AppIcon.png"
/usr/bin/ditto -c -k --keepParent "$PACKAGE_DIR" "$EXPORT_PATH/Setapp/$PRODUCT_NAME.zip"

DSYMS_ARCHIVE="$EXPORT_PATH/Setapp/$PRODUCT_NAME-$VERSION_STRING-Setapp-dSYMs.zip"
/usr/bin/ditto -c -k --keepParent "$ARCHIVE_PATH/dSYMs" "$DSYMS_ARCHIVE"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ $PRODUCT_NAME $SHORT_VERSION_STRING ($VERSION_STRING) for Setapp"
echo "  Upload: $EXPORT_PATH/Setapp/$PRODUCT_NAME.zip"
echo "  dSYMs:  $DSYMS_ARCHIVE"
echo "  Archive: $ARCHIVE_PATH"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
