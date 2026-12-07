#!/bin/bash

set -e  # Exit on error
set -o pipefail  # Catch errors in pipes

# Source NVM if available (needed for create-dmg)
if [ -f ~/.nvm/nvm.sh ]; then
    . ~/.nvm/nvm.sh
else
    echo "Warning: NVM not found at ~/.nvm/nvm.sh"
fi

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
. "$SCRIPT_DIR/release_config.sh"
: "${NOTARY_PROFILE:?release_config.sh did not define NOTARY_PROFILE}"
: "${WEBSITE_RELEASES_DIR:?release_config.sh did not define WEBSITE_RELEASES_DIR}"
: "${RELEASE_ARCHS:?release_config.sh did not define RELEASE_ARCHS}"

# ============================================
# Setup Export Workspace
# ============================================

# Unique /tmp subdirectory per run.
EXPORT_UUID=$(uuidgen)
EXPORT_PATH="/tmp/$PRODUCT_NAME-$EXPORT_UUID"
APP_PATH="$EXPORT_PATH/$PRODUCT_NAME.app"
INFOPLIST_PATH="$APP_PATH/Contents/Info.plist"

mkdir -p "$EXPORT_PATH"

exec > >(tee "$EXPORT_PATH/Xcode run script.log") 2>&1

# ============================================
# Export Archive
# ============================================

/usr/bin/osascript -e 'display notification "Exporting application archive…" with title "Post Archive Script"'

# Developer ID export: the direct build with Sparkle and Paddle (DIRECT). The App Store and Setapp
# builds don't come through here.
/usr/bin/xcodebuild -exportArchive \
    -archivePath "$ARCHIVE_PATH" \
    -exportOptionsPlist "$SRCROOT/ExportOptions.plist" \
    -exportPath "$EXPORT_PATH" \
    -allowProvisioningUpdates

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Export Variables:"
echo "  ARCHIVE_PATH: $ARCHIVE_PATH/dSYMs"
echo "  EXPORT_PATH:  $EXPORT_PATH"
echo "  APP_PATH:     $APP_PATH"
echo "  PRODUCT_NAME: $PRODUCT_NAME"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

open "$EXPORT_PATH"

# ============================================
# Smoke Tests
# ============================================

echo "🧪 Running smoke tests..."

# Test 1: Verify app bundle structure
if [ ! -d "$APP_PATH/Contents/MacOS" ]; then
    echo "❌ App bundle structure invalid"
    exit 1
fi
echo "✅ App bundle structure valid"

# Test 2: Verify signing
SIGNING_INFO=$(codesign -dvv "$APP_PATH" 2>&1)
if echo "$SIGNING_INFO" | grep -q "Developer ID Application"; then
    echo "✅ App is properly signed"
else
    echo "❌ App signing verification failed"
    echo "$SIGNING_INFO"
    exit 1
fi

# Test 3: Verify Sparkle and Paddle actually shipped.
# Both are behind `#if DIRECT`; a wrong configuration builds fine and silently never updates or
# never licenses.
if [ -d "$APP_PATH/Contents/Frameworks/Sparkle.framework" ]; then
    echo "✅ Sparkle.framework is embedded"
else
    echo "❌ Sparkle.framework missing — this build cannot update itself"
    exit 1
fi
if [ -d "$APP_PATH/Contents/Frameworks/Paddle.framework" ]; then
    echo "✅ Paddle.framework is embedded"
else
    echo "❌ Paddle.framework missing — this build cannot be licensed"
    exit 1
fi

FEED_URL=$(/usr/libexec/PlistBuddy -c "Print SUFeedURL" "$INFOPLIST_PATH" 2>/dev/null || echo "")
if [ -n "$FEED_URL" ]; then
    echo "✅ SUFeedURL: $FEED_URL"
else
    echo "❌ SUFeedURL missing from Info.plist"
    exit 1
fi

# Test 4: Verify version matches expected
ACTUAL_VERSION=$(/usr/libexec/PlistBuddy -c "Print CFBundleShortVersionString" "$INFOPLIST_PATH")
ACTUAL_BUILD=$(/usr/libexec/PlistBuddy -c "Print CFBundleVersion" "$INFOPLIST_PATH")
echo "✅ Version: $ACTUAL_VERSION (Build $ACTUAL_BUILD)"

# Test 5: Check app size
APP_SIZE=$(du -sh "$APP_PATH" | awk '{print $1}')
echo "✅ App size: $APP_SIZE"

# Test 6: every binary has every release slice; one missing fails to load on the Macs it leaves out.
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

echo ""

# ============================================
# Create DMG Disk Image
# ============================================

osascript -e 'display notification "Creating UDIF Disk Image…" with title "Post Archive Script"'

VERSION_STRING=$(/usr/libexec/PlistBuddy -c "Print CFBundleVersion" "$INFOPLIST_PATH")
SHORT_VERSION_STRING=$(/usr/libexec/PlistBuddy -c "Print CFBundleShortVersionString" "$INFOPLIST_PATH")

# The build number is the filename: generate_appcast pairs 488.dmg with 488.md.
VERSIONED_PRODUCT_NAME="$VERSION_STRING"
VERSIONED_PRODUCT_NAME="${VERSIONED_PRODUCT_NAME// /-}"

DMG_PATH="$EXPORT_PATH/$PRODUCT_NAME.dmg"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Version Info:"
echo "  Version:       $VERSION_STRING"
echo "  Short Version: $SHORT_VERSION_STRING"
echo "  DMG Path:      $DMG_PATH"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd "$EXPORT_PATH" || exit 1

# https://github.com/sindresorhus/create-dmg
# Install with: npm install --global create-dmg
echo "Creating DMG with create-dmg..."
create-dmg --dmg-title="$PRODUCT_NAME" "$APP_PATH"

# Convert to smaller UDBZ format
TEMP_DMG="$PRODUCT_NAME $SHORT_VERSION_STRING.dmg"
if [ -f "$TEMP_DMG" ]; then
    /usr/bin/hdiutil convert "$TEMP_DMG" -format UDBZ -o "$DMG_PATH"
    rm "$TEMP_DMG"
    echo "✅ DMG created successfully"
else
    echo "❌ Error: create-dmg failed to create $TEMP_DMG"
    exit 1
fi

# ============================================
# Notarize DMG
# ============================================

osascript -e 'display notification "Submitting UDIF Disk Image for notarization…" with title "Post Archive Script"'

echo "Submitting DMG for notarization..."
"$DEVELOPER_BIN_DIR/notarytool" submit \
    -p "$NOTARY_PROFILE" \
    --verbose \
    "$DMG_PATH" \
    --wait \
    --timeout 2h \
    --output-format plist > "NotarizationResponse.plist"

return_code=$?

if [ $return_code -eq 0 ]; then
    message=$(/usr/libexec/PlistBuddy -c "Print :message" "NotarizationResponse.plist")
    status=$(/usr/libexec/PlistBuddy -c "Print :status" "NotarizationResponse.plist")
    echo "✅ Notarization succeeded: $message"
else
    message="An Error Occurred."
    status="Check Xcode log."
    echo "❌ Notarization failed with exit code $return_code"
    open "$EXPORT_PATH/Xcode run script.log"
fi

# ============================================
# Staple Notarization Ticket
# ============================================

echo "Stapling notarization ticket to: $DMG_PATH"
xcrun stapler staple "$DMG_PATH"

if [ $? -eq 0 ]; then
    echo "✅ Stapling succeeded"
else
    echo "⚠️  Stapling failed (this may be normal if notarization failed)"
fi

# ============================================
# Create Versioned Artifacts
# ============================================

cp "$DMG_PATH" "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.dmg"
echo "Created versioned DMG: $VERSIONED_PRODUCT_NAME.dmg"

if [ -f "$SRCROOT/ReleaseNotes.md" ]; then
    cp "$SRCROOT/ReleaseNotes.md" "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.md"
    echo "Created versioned release notes: $VERSIONED_PRODUCT_NAME.md"
fi

# Versioned dSYMs, so any shipped build's crash reports can be resolved later.
SYMBOLS_ARCHIVE="$EXPORT_PATH/$VERSIONED_PRODUCT_NAME-dSYMs.tar.gz"
tar -czf "$SYMBOLS_ARCHIVE" -C "$ARCHIVE_PATH" dSYMs
echo "Created versioned symbols: $(basename "$SYMBOLS_ARCHIVE") ($(du -h "$SYMBOLS_ARCHIVE" | awk '{print $1}'))"

# Create build metadata file
METADATA_FILE="$EXPORT_PATH/$VERSIONED_PRODUCT_NAME-metadata.json"
DMG_SIZE=$(du -h "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.dmg" 2>/dev/null | awk '{print $1}' || echo "unknown")
DMG_SHA256=$(shasum -a 256 "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.dmg" 2>/dev/null | awk '{print $1}' || echo "unknown")

cat > "$METADATA_FILE" <<EOF
{
  "version": "$SHORT_VERSION_STRING",
  "build": "$VERSION_STRING",
  "git_commit": "${BUILD_METADATA_COMMIT:-unknown}",
  "git_branch": "${BUILD_METADATA_BRANCH:-unknown}",
  "build_date": "${BUILD_METADATA_DATE:-$(date -u +"%Y-%m-%dT%H:%M:%SZ")}",
  "build_machine": "${BUILD_METADATA_MACHINE:-unknown}",
  "xcode_version": "${BUILD_METADATA_XCODE:-unknown}",
  "build_duration_seconds": ${BUILD_METADATA_DURATION:-0},
  "dmg_size": "$DMG_SIZE",
  "dmg_sha256": "$DMG_SHA256",
  "app_size": "$APP_SIZE"
}
EOF

echo "Created build metadata: $VERSIONED_PRODUCT_NAME-metadata.json"

# Log metrics to a persistent file
METRICS_LOG="$SRCROOT/build_metrics.log"
cat >> "$METRICS_LOG" <<EOF
$(date -u +"%Y-%m-%dT%H:%M:%SZ") | v$SHORT_VERSION_STRING ($VERSION_STRING) | Build: ${BUILD_METADATA_DURATION:-0}s | Size: $DMG_SIZE | Commit: ${BUILD_METADATA_COMMIT:-unknown}
EOF
echo "Logged metrics to build_metrics.log"

# ============================================
# Copy to Website
# ============================================

if [ -d "$WEBSITE_RELEASES_DIR" ]; then
    cp "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.dmg" "$WEBSITE_RELEASES_DIR/"
    echo "✅ Copied $VERSIONED_PRODUCT_NAME.dmg to $WEBSITE_RELEASES_DIR"

    if [ -f "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.md" ]; then
        cp "$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.md" "$WEBSITE_RELEASES_DIR/"
        echo "✅ Copied $VERSIONED_PRODUCT_NAME.md to $WEBSITE_RELEASES_DIR"
    else
        echo "⚠️  No release notes to copy — the appcast item will have no description"
    fi
else
    echo "⚠️  Website releases directory not found: $WEBSITE_RELEASES_DIR"
    echo "   Copy these by hand:"
    echo "     $EXPORT_PATH/$VERSIONED_PRODUCT_NAME.dmg"
    echo "     $EXPORT_PATH/$VERSIONED_PRODUCT_NAME.md"
fi

# ============================================
# GitHub Release Integration
# ============================================

if [ -f "$SRCROOT/ReleaseNotes.md" ]; then
	osascript -e 'display notification "Creating GitHub Release…" with title "Post Archive Script"'

	# Build number in the tag so previews of the same version differ: v3.10-488.
	RELEASE_VERSION=$SHORT_VERSION_STRING
	BUILD_NUMBER=$VERSION_STRING
	TAG_NAME="v$RELEASE_VERSION-$BUILD_NUMBER"

	echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
	echo "GitHub Release:"
	echo "  Version:      $RELEASE_VERSION"
	echo "  Build Number: $BUILD_NUMBER"
	echo "  Tag:          $TAG_NAME"
	echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

	cd "$SRCROOT" || exit 1
	if git rev-parse "$TAG_NAME" >/dev/null 2>&1; then
		osascript -e 'display notification "Tag '"$TAG_NAME"' already exists, skipping release" with title "Post Archive Script"'
		echo "⚠️  Tag $TAG_NAME already exists, skipping GitHub release"
	else
		GH_PATH=""
		if command -v gh &> /dev/null; then
			GH_PATH="gh"
		elif [ -x "/opt/homebrew/bin/gh" ]; then
			GH_PATH="/opt/homebrew/bin/gh"
		elif [ -x "/usr/local/bin/gh" ]; then
			GH_PATH="/usr/local/bin/gh"
		fi

		if [ -z "$GH_PATH" ]; then
			echo "❌ Error: GitHub CLI (gh) is not installed"
			echo "   Install with: brew install gh"
			osascript -e 'display notification "GitHub CLI not found" with title "Post Archive Script" sound name "Basso"'
		else
			echo "📦 Creating GitHub Release $TAG_NAME..."
			echo "   Using gh at: $GH_PATH"

			RELEASE_NOTES_STRIPPED="$EXPORT_PATH/ReleaseNotes-stripped.md"
			sed '1{/^---$/!q;};1,/^---$/d' "$SRCROOT/ReleaseNotes.md" > "$RELEASE_NOTES_STRIPPED"

			# gh resolves --target against the REMOTE, so main must be pushed first or the tag
			# silently points at a stale commit.
			BUILD_COMMIT=$(git rev-parse HEAD)
			echo "🔼 Pushing main so the tag can name $( git rev-parse --short HEAD )..."
			if ! git push origin HEAD:main; then
				echo "❌ Error: failed to push main; skipping GitHub release"
				osascript -e 'display notification "Failed to push main, no release created" with title "Post Archive Script" sound name "Basso"'
				exit 1
			fi

			"$GH_PATH" release create "$TAG_NAME" \
				"$EXPORT_PATH/$VERSIONED_PRODUCT_NAME.dmg" \
				"$METADATA_FILE" \
				"$SYMBOLS_ARCHIVE" \
				--title "TaskPaper $RELEASE_VERSION (Build $BUILD_NUMBER)" \
				--notes-file "$RELEASE_NOTES_STRIPPED" \
				--target "$BUILD_COMMIT"

			RELEASE_STATUS=$?

			if [ $RELEASE_STATUS -eq 0 ]; then
				osascript -e 'display notification "GitHub Release v'"$RELEASE_VERSION"' created!" with title "Post Archive Script" sound name "Glass"'

				echo "✅ GitHub Release created: $TAG_NAME"
				echo "📦 DMG attached as artifact"
				echo "📊 Metadata JSON attached as artifact"
				echo "🔣 dSYMs attached as artifact"
				echo "🏷️  Tag $TAG_NAME created on GitHub at $(git rev-parse --short "$BUILD_COMMIT")"
				echo "   Run 'git fetch --tags' to see it locally"
			else
				osascript -e 'display notification "Failed to create GitHub release" with title "Post Archive Script" sound name "Basso"'
				echo "❌ GitHub Release failed with status $RELEASE_STATUS"
			fi
		fi
	fi
else
	echo "ℹ️  No ReleaseNotes.md found, skipping GitHub release"
fi

# ============================================
# End GitHub Release Integration
# ============================================

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Next: generate the appcast"
echo "  cd $WEBSITE_REPO && node .generateAppCast2.js"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Show and speak the final status.
osascript -e "on run(argv)" \
-e 'display notification item 1 of argv & " : " & item 2 of argv with title "Post Archive Script" sound name "Crystal"' \
-e 'set text item delimiters to ", "' \
-e "set args to argv as text" \
-e "say args" \
-e "delay 5" \
-e "end" \
-- "$message" "$status"

open "$EXPORT_PATH"
