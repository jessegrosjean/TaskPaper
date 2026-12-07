#!/bin/bash

set -e  # Exit on error

if [ -z "$1" ] || { [ -n "$2" ] && [ "$2" != "--final" ]; }; then
    echo "Usage: ./prepare_release.sh <version> [--final]"
    echo ""
    echo "Examples:"
    echo "  ./prepare_release.sh 3.10            # Preview build"
    echo "  ./prepare_release.sh 3.10 --final    # Final release"
    echo ""
    echo "Build number is automatically incremented from CURRENT_PROJECT_VERSION"
    exit 1
fi

NEW_VERSION=$1
# Previews by default: a preview shipped to everyone costs more than a final labeled preview.
PREVIEW_LINE=$'preview: true\n'
RELEASE_KIND="preview"
if [ "$2" = "--final" ]; then
    PREVIEW_LINE=""
    RELEASE_KIND="final release"
fi
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$SCRIPT_DIR/../.."
RELEASE_NOTES_PATH="$PROJECT_ROOT/TaskPaper/ReleaseNotes.md"
PROJECT_FILE="$PROJECT_ROOT/TaskPaper/TaskPaper.xcodeproj/project.pbxproj"

cd "$PROJECT_ROOT"

CURRENT_BUILD=$(grep -m 1 "CURRENT_PROJECT_VERSION" "$PROJECT_FILE" | sed -E 's/.*= ([0-9]+);/\1/')
BUILD_NUMBER=$((CURRENT_BUILD + 1))

echo "🚀 Preparing $RELEASE_KIND $NEW_VERSION (Build $BUILD_NUMBER)..."
echo "   Previous build: $CURRENT_BUILD"

GH_PATH=""
if command -v gh &> /dev/null; then
    GH_PATH="gh"
elif [ -x "/opt/homebrew/bin/gh" ]; then
    GH_PATH="/opt/homebrew/bin/gh"
elif [ -x "/usr/local/bin/gh" ]; then
    GH_PATH="/usr/local/bin/gh"
fi

if [ -n "$GH_PATH" ]; then
    LAST_TAG=$("$GH_PATH" release list --limit 1 --json tagName --jq '.[0].tagName' 2>/dev/null || echo "")
else
    echo "⚠️  GitHub CLI (gh) not found, skipping release notes from previous release"
    LAST_TAG=""
fi

# `version` is the build number: generate_appcast pairs NNN.md with NNN.dmg, and the releases
# page links `{{ release.data.version }}.dmg`. `preview: true` puts the build on the preview
# channel once the feed has a final; see scripts/RELEASE.md.
cat > "$RELEASE_NOTES_PATH" <<EOF
---
layout: home.njk
title: TaskPaper $NEW_VERSION
${PREVIEW_LINE}date: $(date +%Y-%m-%d)
version: $BUILD_NUMBER
eleventyNavigation:
  key: $BUILD_NUMBER
  parent: TaskPaper Releases
---

## TaskPaper $NEW_VERSION (Build $BUILD_NUMBER)

### Changes

EOF

if [ -z "$LAST_TAG" ]; then
    # Releases before these scripts have no GitHub release; their commits were "TaskPaper NNN"
    # or "preview NNN".
    LAST_TAG=$(git log -1 --format=%h -E --grep='^(TaskPaper|preview) [0-9]+$' 2>/dev/null || echo "")
fi

if [ -z "$LAST_TAG" ]; then
    # No previous release: don't dump the whole history.
    echo "⚠️  No previous releases found on GitHub"
    echo "📝 Listing the last 50 commits for reference..."
    echo "*No previous release found. The last 50 commits, for reference — write the real notes by hand.*" >> "$RELEASE_NOTES_PATH"
    echo "" >> "$RELEASE_NOTES_PATH"
    git log -n 50 --no-merges --pretty=format:"- %s%n%b" >> "$RELEASE_NOTES_PATH"
else
    echo "📦 Last release: $LAST_TAG"
    echo "📝 Generating release notes from $LAST_TAG to HEAD..."
    git log "$LAST_TAG..HEAD" --no-merges --pretty=format:"- %s%n%b" >> "$RELEASE_NOTES_PATH"
fi

echo "" >> "$RELEASE_NOTES_PATH"
echo "" >> "$RELEASE_NOTES_PATH"
echo "---" >> "$RELEASE_NOTES_PATH"
echo "*Released: $(date +%Y-%m-%d)*" >> "$RELEASE_NOTES_PATH"

echo "✅ Release notes created in TaskPaper/ReleaseNotes.md"

echo "📌 Updating version to $NEW_VERSION (build $BUILD_NUMBER)..."

# Global on purpose: the app and `taskpaper` CLI targets must report the same version.
sed -i '' "s/MARKETING_VERSION = [^;]*;/MARKETING_VERSION = $NEW_VERSION;/g" "$PROJECT_FILE"
sed -i '' "s/CURRENT_PROJECT_VERSION = [0-9]*;/CURRENT_PROJECT_VERSION = $BUILD_NUMBER;/g" "$PROJECT_FILE"

echo "✅ Version numbers updated in project.pbxproj"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 Next steps:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "1. Review and edit TaskPaper/ReleaseNotes.md"
echo "2. Commit changes:"
echo "   git add TaskPaper/ReleaseNotes.md TaskPaper/TaskPaper.xcodeproj/project.pbxproj"
echo "   git commit -m 'Prepare release $NEW_VERSION ($BUILD_NUMBER)'"
echo "3. Run automated release:"
echo "   ./TaskPaper/scripts/archive_release.sh"
echo "   This will:"
echo "   - Run pre-flight checks"
echo "   - Build and archive"
echo "   - Build and notarize DMG"
echo "   - Create GitHub release"
echo "   - Tag as v$NEW_VERSION-$BUILD_NUMBER"
echo "   - Push to GitHub"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "⏸️  Paused for your review. Edit TaskPaper/ReleaseNotes.md now."
