#!/bin/bash

set -e  # Exit on error

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
. "$SCRIPT_DIR/release_config.sh"
: "${RELEASE_ARCHS:?release_config.sh did not define RELEASE_ARCHS}"
PROJECT_ROOT="$SCRIPT_DIR/../.."
WORKSPACE_FILE="$PROJECT_ROOT/TaskPaper.xcworkspace"
SCHEME="TaskPaper Direct"

cd "$PROJECT_ROOT"

echo "🚦 Running pre-flight checks..."
if ! "$SCRIPT_DIR/preflight_checks.sh"; then
    echo ""
    echo "❌ Pre-flight checks failed. Fix the issues above before continuing."
    exit 1
fi
echo ""

BUILD_START_TIME=$(date +%s)

echo "🏗️  Starting Xcode archive process..."
echo ""
echo "Workspace: $WORKSPACE_FILE"
echo "Scheme:    $SCHEME"
echo ""

ARCHIVE_PATH="$HOME/Library/Developer/Xcode/Archives/$(date +%Y-%m-%d)/TaskPaper Direct $(date +%m-%d-%y,\ %l.%M\ %p).xcarchive"

echo "📦 Archiving to: $ARCHIVE_PATH"
echo ""

# ARCHS names the release slices explicitly; post_archive.sh fails if any binary lacks one.
xcodebuild archive \
    -workspace "$WORKSPACE_FILE" \
    -scheme "$SCHEME" \
    -configuration Release \
    -skipMacroValidation \
    -archivePath "$ARCHIVE_PATH" \
    ARCHS="$RELEASE_ARCHS"

ARCHIVE_STATUS=$?
BUILD_END_TIME=$(date +%s)
BUILD_DURATION=$((BUILD_END_TIME - BUILD_START_TIME))

if [ $ARCHIVE_STATUS -eq 0 ]; then
    echo ""
    echo "✅ Archive succeeded in ${BUILD_DURATION}s!"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo "Archive location: $ARCHIVE_PATH"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "🚀 Running post_archive.sh to export, notarize, and create GitHub release..."
    echo ""

    GIT_COMMIT=$(git rev-parse --short HEAD)
    GIT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
    XCODE_VERSION=$(/usr/bin/xcodebuild -version | head -1 | awk '{print $2}')
    BUILD_MACHINE=$(hostname)
    BUILD_DATE=$(date -u +"%Y-%m-%dT%H:%M:%SZ")

    export ARCHIVE_PATH="$ARCHIVE_PATH"
    export SRCROOT="$PROJECT_ROOT/TaskPaper"
    export PRODUCT_NAME="TaskPaper"
    export DEVELOPER_BIN_DIR="/Applications/Xcode.app/Contents/Developer/usr/bin"
    export BUILD_METADATA_COMMIT="$GIT_COMMIT"
    export BUILD_METADATA_BRANCH="$GIT_BRANCH"
    export BUILD_METADATA_XCODE="$XCODE_VERSION"
    export BUILD_METADATA_MACHINE="$BUILD_MACHINE"
    export BUILD_METADATA_DATE="$BUILD_DATE"
    export BUILD_METADATA_DURATION="$BUILD_DURATION"

    "$SCRIPT_DIR/post_archive.sh"

    POST_ARCHIVE_STATUS=$?
    TOTAL_END_TIME=$(date +%s)
    TOTAL_DURATION=$((TOTAL_END_TIME - BUILD_START_TIME))

    if [ $POST_ARCHIVE_STATUS -eq 0 ]; then
        echo ""
        echo "🎉 Release process completed successfully!"
        echo ""
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
        echo "Build Metrics:"
        echo "  Archive Time: ${BUILD_DURATION}s"
        echo "  Total Time:   ${TOTAL_DURATION}s"
        echo "  Git Commit:   $GIT_COMMIT"
        echo "  Xcode:        $XCODE_VERSION"
        echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    else
        echo ""
        echo "⚠️  Post-archive script failed with exit code $POST_ARCHIVE_STATUS"
        echo "   Check the log at: /tmp/TaskPaper-*/Xcode run script.log"
    fi
else
    echo ""
    echo "❌ Archive failed with exit code $ARCHIVE_STATUS after ${BUILD_DURATION}s"
    echo ""
    exit $ARCHIVE_STATUS
fi
