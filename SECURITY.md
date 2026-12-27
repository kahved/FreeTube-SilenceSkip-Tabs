# SilenceSkip security and privacy

This is an independent, AI-assisted fork. The review below covers changes to FreeTube, not a full audit of Electron, FreeTube, dependencies or network traffic.

## Scope and data flow

The [player baseline](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/commit/729b72915f075f67050d945bbd2964b6ddc42231) is based on [FreeTube 44a95d8](https://github.com/FreeTubeApp/FreeTube/commit/44a95d82feaa29721946d5cfb4ffec750292f5f3). Compare the playback changes with `git diff 44a95d8 729b729 -- src` in a full clone.

- [Live monitoring](src/renderer/helpers/silence/monitor.js) reads the video element's playback track via captureStream. It does not request the microphone. Stopping disconnects the analyser, stops captured tracks and closes the audio context.
- The [player](src/renderer/components/FtShakaVideoPlayer/FtShakaVideoPlayer.vue) can keep up to 8 MiB of compressed DASH audio (96 segments at most, each up to 2 MiB) in memory even with skipping off. New profiles start with silence skipping enabled. Local analysis runs when skipping is enabled or the panel is open. Closing it with skipping disabled stops the controller. Recent segments and measurements can remain in memory until the player is destroyed.
- The [decoder worker](src/renderer/helpers/silence/worker.js) returns timestamps and power measurements. The silence helpers contain no audio upload or audio file export. No extra Legacy stream is requested for preview. Preferences persist in the SilenceSkip profile.
- Time saved is estimated locally. IndexedDB holds the lifetime counter and, with history enabled, up to 99,000 video IDs with savings and timestamps. Clearing FreeTube history clears corresponding records unless unlinked in the gear menu. The lifetime counter is preserved. Automatic threshold uses a rolling sample of audio levels in memory.
- FreeTube still contacts video providers and any configured services. Optional update checks default to off. When enabled they query GitHub for the latest non-prerelease release of this fork. Downloads require user action.
- The fork uses a separate application name and leaves the standard freetube:// handler alone. Different SilenceSkip versions may share settings. Platform integration and coexistence must still be tested on each OS.

## Verify a candidate

The command below applies to builds after the repository rename. For earlier builds, check the original workflow identity (`kahved/FreeTube-SilenceSkip`) in the signed provenance. A rename does not re-sign existing packages.

For a release, download the package and SHA256SUMS from the same release. Match the release tag to the source commit shown in the successful **Release SkipTabs** run.

For a test build, use a successful **Build SkipTabs** run from `main` or a `candidate/` branch. Extract the outer Actions artifact ZIP and use the enclosed package with the combined SHA256SUMS from the `packages-checksums` artifact in the same run.

Run the checks from the download directory before extracting a portable package archive. On Linux, run `sha256sum --ignore-missing -c SHA256SUMS` and check for `OK` next to your package. On Windows, run `Get-FileHash -Algorithm SHA256 -LiteralPath ".\PACKAGE"` and compare the result with the line for that filename in SHA256SUMS.

Use a current version of [GitHub CLI](https://cli.github.com/) for the attestation check. Replace `PACKAGE` with the downloaded filename, `COMMIT` with the full source commit SHA from the run summary, and `SOURCE_REF` with the run's branch ref. Use `refs/heads/main` for a release or a build from `main`. For a candidate build, use `refs/heads/` followed by the full candidate branch name.

```sh
gh attestation verify "./PACKAGE" --source-digest "COMMIT" --source-ref "SOURCE_REF" --repo kahved/FreeTube-SilenceSkip-Tabs --signer-workflow kahved/FreeTube-SilenceSkip-Tabs/.github/workflows/silenceskip.yml
```

A matching checksum alone does not authenticate a publisher. GitHub provenance binds files to a workflow. It does not certify safety or replace Windows code signing. Local builds do not carry the workflow attestation.

## Reporting

Use GitHub's private vulnerability reporting feature on the fork if enabled. Otherwise request a private contact channel without posting sensitive details. Never include account data, cookies or signed playback URLs in a public report.
