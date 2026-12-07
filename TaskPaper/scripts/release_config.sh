# Sourced by preflight_checks.sh, archive_release.sh, post_archive.sh, archive_appstore.sh and
# archive_setapp.sh; no shebang. Keep it POSIX sh.

# The slices a release ships. The archive scripts pass them as ARCHS and fail if any binary
# in the app lacks one.
RELEASE_ARCHS="arm64 x86_64"

# notarytool profile, shared with Bike and WriteRoom. Created with:
#   xcrun notarytool store-credentials "$NOTARY_PROFILE" \
#     --apple-id <apple-id> --team-id 64A5CLJP5W
# Don't verify with security(1): it can't see the data-protection keychain and reports
# "not found". Use `xcrun notarytool history -p "$NOTARY_PROFILE"`.
NOTARY_PROFILE="notary-profile-name"

# Output location for the DMG, release notes and appcast.
WEBSITE_REPO="$HOME/Documents/GitHub/hogbaysoftware.com"
WEBSITE_RELEASES_DIR="$WEBSITE_REPO/src/taskpaper/releases"
