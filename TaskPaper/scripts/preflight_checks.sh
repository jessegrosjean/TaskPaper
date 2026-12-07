#!/bin/bash

# Release preflight. Exits 0 if all checks pass, 1 otherwise.

set -e

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$SCRIPT_DIR/../.."

. "$SCRIPT_DIR/release_config.sh"
: "${NOTARY_PROFILE:?release_config.sh did not define NOTARY_PROFILE}"

cd "$PROJECT_ROOT"

ERRORS=0

echo "🔍 Running pre-flight checks..."
echo ""

# Check 1: Uncommitted changes
echo "📝 Checking for uncommitted changes..."
if ! git diff-index --quiet HEAD --; then
    echo "❌ You have uncommitted changes. Commit or stash them first."
    echo "   Files modified:"
    git diff --name-only | sed 's/^/   - /'
    ERRORS=$((ERRORS + 1))
else
    echo "✅ Working directory is clean"
fi
echo ""

# Check 2: Current branch
echo "🌿 Checking current branch..."
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "⚠️  Warning: You're on branch '$CURRENT_BRANCH', not 'main'"
    echo "   Continue at your own risk."
else
    echo "✅ On main branch"
fi
echo ""

# Check 3: GitHub CLI authentication
echo "🔑 Checking GitHub CLI authentication..."
if ! command -v gh &> /dev/null; then
    if [ -x "/opt/homebrew/bin/gh" ]; then
        GH_PATH="/opt/homebrew/bin/gh"
    elif [ -x "/usr/local/bin/gh" ]; then
        GH_PATH="/usr/local/bin/gh"
    else
        echo "❌ GitHub CLI (gh) is not installed"
        echo "   Install with: brew install gh"
        ERRORS=$((ERRORS + 1))
        GH_PATH=""
    fi
else
    GH_PATH="gh"
fi

if [ -n "$GH_PATH" ]; then
    if "$GH_PATH" auth status &> /dev/null; then
        echo "✅ GitHub CLI is authenticated"
    else
        echo "❌ GitHub CLI is not authenticated"
        echo "   Run: gh auth login"
        ERRORS=$((ERRORS + 1))
    fi
fi
echo ""

# Check 4: create-dmg installation
echo "💿 Checking for create-dmg..."
if command -v create-dmg &> /dev/null; then
    echo "✅ create-dmg is installed"
else
    echo "❌ create-dmg is not installed"
    echo "   Install with: npm install --global create-dmg"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Check 5: Xcode and tools
echo "🔨 Checking Xcode tools..."
if [ ! -d "/Applications/Xcode.app" ]; then
    echo "❌ Xcode not found at /Applications/Xcode.app"
    ERRORS=$((ERRORS + 1))
else
    XCODE_VERSION=$(/usr/bin/xcodebuild -version | head -1)
    echo "✅ $XCODE_VERSION"
fi
echo ""

# Check 6: Notarization credentials
# Asks notarytool (not security(1), see release_config.sh), which also proves the credential works.
echo "🔐 Checking notarization credentials..."
if xcrun notarytool history -p "$NOTARY_PROFILE" &> /dev/null; then
    echo "✅ Notarization credentials valid ($NOTARY_PROFILE)"
else
    echo "❌ Notarization credentials missing, invalid, or unreachable"
    echo "   Profile: $NOTARY_PROFILE"
    echo "   Recreate with:"
    echo "     xcrun notarytool store-credentials $NOTARY_PROFILE \\"
    echo "       --apple-id <apple-id> --team-id 64A5CLJP5W"
    echo "   (If the network is down, notarization cannot succeed either.)"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Check 7: Sparkle EdDSA private key
# Needed by generate_appcast; fail before a wasted notarization round trip. Login keychain,
# generic password "https://sparkle-project.org", account "ed25519" (shared with Bike).
echo "🔏 Checking Sparkle EdDSA signing key..."
if security find-generic-password -s "https://sparkle-project.org" -a "ed25519" &> /dev/null; then
    echo "✅ Sparkle signing key present in login keychain"
else
    echo "⚠️  Sparkle EdDSA private key not found in the login keychain"
    echo "   generate_appcast cannot sign the DMG without it, and every copy of"
    echo "   TaskPaper refuses an update whose signature does not match"
    echo "   SUPublicEDKey. If it is stored under a non-default account name this"
    echo "   warning is harmless; otherwise recover it before releasing."
fi
echo ""

# Check 8: Website repo
echo "🌐 Checking website repo..."
if [ -d "$WEBSITE_RELEASES_DIR" ]; then
    echo "✅ Releases directory found: $WEBSITE_RELEASES_DIR"

    # generate_appcast signs and publishes EVERY archive here, so a stray zip becomes an update offer.
    STRAY=$(find "$WEBSITE_RELEASES_DIR" -maxdepth 1 \( -name "*.zip" -o -name "*.tar.gz" \) 2>/dev/null)
    if [ -n "$STRAY" ]; then
        echo "⚠️  Archives in the releases directory that generate_appcast will publish:"
        echo "$STRAY" | sed 's/^/   - /'
        echo "   Delete them unless they are meant to be offered as updates."
    fi
else
    echo "❌ Releases directory not found: $WEBSITE_RELEASES_DIR"
    echo "   Set WEBSITE_REPO in scripts/release_config.sh"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Check 9: Disk space
echo "💾 Checking disk space..."
AVAILABLE_GB=$(df -g . | awk 'NR==2 {print $4}')
if [ "$AVAILABLE_GB" -lt 5 ]; then
    echo "⚠️  Warning: Low disk space (${AVAILABLE_GB}GB available)"
    echo "   At least 5GB recommended for builds"
else
    echo "✅ Sufficient disk space (${AVAILABLE_GB}GB available)"
fi
echo ""

# Summary
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
if [ $ERRORS -eq 0 ]; then
    echo "✅ All pre-flight checks passed!"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    exit 0
else
    echo "❌ $ERRORS check(s) failed"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "Fix the issues above before proceeding with release."
    exit 1
fi
