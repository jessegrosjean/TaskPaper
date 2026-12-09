# TaskPaper release scripts

The release pipeline: the direct download, then the same commit for the App
Store and Setapp. Copied from WriteRoom's `WriteRoom/scripts` and kept close to
them, so a fix to one is a readable diff against the other.

Driven end to end by the `/taskpaper-release` command in the hogbaycontext repo,
but every script runs on its own.

| Script                | What it does                                                              |
| --------------------- | ------------------------------------------------------------------------- |
| `release_config.sh`   | Sourced by the others. Release slices, the notarytool profile and the website paths. |
| `preflight_checks.sh` | Clean tree, branch, `gh` auth, `create-dmg`, Xcode, notary creds, Sparkle key, website dir, disk. |
| `prepare_release.sh`  | Bumps `CURRENT_PROJECT_VERSION`, sets `MARKETING_VERSION`, drafts `TaskPaper/ReleaseNotes.md` from commits. |
| `archive_release.sh`  | Preflight → `xcodebuild archive` (`TaskPaper Direct`) → `post_archive.sh`. |
| `post_archive.sh`     | Export → smoke tests → DMG → notarize → staple → copy to website → GitHub release. |
| `archive_appstore.sh` | `TaskPaper` scheme archive → smoke tests → export and upload to App Store Connect. `--export-only` writes a local `.pkg` instead. |
| `archive_setapp.sh`   | `TaskPaper Setapp` scheme archive → export → smoke tests → notarize → staple → `TaskPaper.zip` for the Setapp portal. |

## The usual run

```sh
./TaskPaper/scripts/prepare_release.sh 3.10
# edit TaskPaper/ReleaseNotes.md
git add TaskPaper/ReleaseNotes.md TaskPaper/TaskPaper.xcodeproj/project.pbxproj
git commit -m "Prepare release 3.10 (488)"
./TaskPaper/scripts/archive_release.sh
./TaskPaper/scripts/archive_appstore.sh
./TaskPaper/scripts/archive_setapp.sh          # keep the zip; it is uploaded when the build goes final
cd ~/Documents/GitHub/hogbaysoftware.com && node .generateAppCast2.js
```

## Things worth knowing

- **One version for every target.** `CURRENT_PROJECT_VERSION` and
  `MARKETING_VERSION` live in the project, and all three Info.plists read them.
  `prepare_release.sh` changes them globally, so the `taskpaper` command line
  tool reports the same version as the app.

- **The build number is the filename.** `488.dmg` and `488.md` land side by side
  in `hogbaysoftware.com/src/taskpaper/releases/`, and Sparkle's
  `generate_appcast` pairs them by that name. A DMG with no matching `.md` gets
  an appcast item with an empty description rather than an error.

- **`generate_appcast` publishes every archive in the directory.** Anything with
  a `.dmg`/`.zip`/`.tar.gz` extension sitting there gets signed and offered as an
  update. Old releases live in `releases/history/`, which it doesn't read.
  `preflight_checks.sh` warns about strays; take the warning seriously.

- **Previews vs. finals is one frontmatter field.** `prepare_release.sh` always
  writes `preview: true` into the notes; promoting deletes it. On the website that field
  labels the build on the releases page, keeps it out of `/taskpaper/TaskPaper.dmg`,
  and puts it on the Sparkle `preview` channel. `PreviewRelease.status(ofBuild:in:)`
  reads the other side of that: an untagged entry for the running build is a final,
  and the app drops its "Preview" badge. So the feed must always keep a final, or a
  reader who hasn't ticked "Include preview releases in updates" is offered nothing.

  Every release is a preview. `/promote-release taskpaper <build>` in hogbaycontext
  makes one the final without a rebuild: it folds the previews' notes together,
  retires their files, regenerates the feed, releases the approved App Store
  version and asks for the Setapp upload.

- **Sparkle and Paddle are behind `#if DIRECT`.** An archive built from the wrong
  scheme signs, notarizes and installs perfectly and then never updates or
  licenses. `post_archive.sh` fails if either framework or `SUFeedURL` is missing;
  `archive_appstore.sh` and `archive_setapp.sh` fail if either is present.

- **The EdDSA signing key is shared with Bike and WriteRoom.** It lives in the
  login keychain and nowhere else. Losing it means shipping a new public key in a
  new build, and no already-installed copy can update itself across that change.

- **Notarization is not code signing.** `notarytool` credentials live in the
  data-protection keychain, which `security(1)` cannot see; `xcrun notarytool
  history -p <profile>` is the only real check.

- **Uploading is not submitting.** `archive_appstore.sh` uploads the same commit
  and build number (`ExportOptions-AppStore.plist` turns off Xcode's renumbering).
  The build waits in App Store Connect until it is attached to a version and sent
  to review. An App Store version train closes when that version is approved, so
  the next upload needs a new `MARKETING_VERSION`.

- **The App Store build must contain nothing unsandboxed.** `archive_appstore.sh`
  fails if any executable, the embedded `taskpaper` tool included, lacks the
  app-sandbox entitlement.
