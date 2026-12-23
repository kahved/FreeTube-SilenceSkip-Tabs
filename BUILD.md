# Build FreeTube SilenceSkip + Tabs

A build turns source code into files you can run or install. If you only want the app, [download a release](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/releases/latest).

## Build locally

Build on the system you want to use. To produce both platforms in one run, use [GitHub Actions](#github-actions).

**1. Check the requirements.** Both platforms need [Git](https://git-scm.com/downloads), [Node.js 24.23.0](https://nodejs.org/dist/v24.23.0/) with npm, and pnpm 11.29.1.

| Platform | Additional requirements | Output |
| --- | --- | --- |
| Windows x64 | None | Portable ZIP |
| Linux x64 (Debian / Ubuntu) | `build-essential`, `python3` | AppImage and DEB |

Open Command Prompt on Windows or Terminal on Linux. If pnpm is missing, run `npm install --global pnpm@11.29.1` once.

**2. Download the source.** Open a terminal in a writable folder where you want the project. If you already cloned it, open the existing project folder instead.

```sh
git clone https://github.com/kahved/FreeTube-SilenceSkip-Tabs.git
cd FreeTube-SilenceSkip-Tabs
```

This gets the latest code on main. For a published version, see [Build a specific release](#build-a-specific-release) before continuing.

**3. Install dependencies.** This downloads the versions recorded in `pnpm-lock.yaml` without rewriting it. Stay in the project folder. The first build also needs an internet connection.

```sh
pnpm install --frozen-lockfile
```

**4. Build the packages.** Run one command.

```sh
pnpm run build:skiptabs
```

This runs the SkipTabs packaging script from [package.json](package.json) for your operating system.

**5. Open the build folder.** Look inside `FreeTube-SilenceSkip-Tabs/build/`. The version numbers in filenames vary.

| File ending | Next step |
| --- | --- |
| `-Portable-x64.zip` | Extract the entire ZIP, then open `FreeTube SilenceSkip.exe` in the extracted folder. |
| `-x86_64.AppImage` | Allow execution in file properties and open the file. |
| `-amd64.deb` | On Debian or Ubuntu, open the package with your software installer. |

On Linux choose the package for your distribution. Building alone does not install the app. Local builds can share a profile with an installed SkipTabs release. Close SkipTabs before testing.

### Updating a Debian test build

The application version stays the same until a new release is prepared. Each Linux build gets a timestamp-based package revision in milliseconds since the Unix epoch. This makes a later build of the same application version an upgrade in Debian, even when switching between local, Build and Release workflows. Package names still use the application version.

You can inspect the package before installing it with `dpkg-deb -f ./package.deb Version`. To check the installed version, run `dpkg-query -W freetube-silenceskip`. Replace `package.deb` with the actual filename. Close the running application before updating.

## GitHub Actions

Use this route to build both platforms without installing development tools.

1. Sign in to GitHub. Open [the SkipTabs repository](https://github.com/kahved/FreeTube-SilenceSkip-Tabs) and choose **Fork**. If you already have a FreeTube fork, check that its main branch contains the SkipTabs code.
2. Open **Actions** in your own repository. Enable workflows if prompted.
3. Select **Build SkipTabs** and click **Run workflow** on **main**. DEB is selected by default. Clear it if you only want another format.
4. Check one or more packages and start the run. Only selected platforms build. Each platform compiles once.
5. Open the completed run and download the artifact for your format within seven days. Extract the outer GitHub ZIP to find the package and its SHA-256 file.

| Selection | What to do after extraction |
| --- | --- |
| DEB | Install on Debian or Ubuntu. |
| AppImage | Make executable before launching. |
| RPM | Install with your RPM package manager. |
| Pacman (experimental) | Test the local package in an Arch environment. |
| Portable EXE | Launch the executable without installation. |
| Windows ZIP or 7z | Extract the entire inner archive and run `FreeTube SilenceSkip.exe`. |

For local builds the default outputs remain unchanged. To select formats, set `SKIPTABS_TARGETS` for the command. On Linux use e.g. `SKIPTABS_TARGETS="deb AppImage" pnpm run build:skiptabs`. Additional Linux targets are `rpm` (requires rpmbuild) and `pacman` (requires bsdtar from libarchive-tools). In Windows Command Prompt run `set "SKIPTABS_TARGETS=portable zip 7z"` before building. Clear it with `set "SKIPTABS_TARGETS="` afterwards.

## CI and releases

**SkipTabs CI** checks test lint, runs tests and compiles the application on Linux after code pushes to main. It uploads no packages.

**Release SkipTabs** is restricted to the maintainer repository on main. First commit a new version in package.json. Enter that version without the leading v and supply release notes. The workflow builds all seven packages, verifies provenance and publishes the release. Its temporary artifacts last seven days. The published assets remain available separately.

Both manual workflows use [the shared build](.github/workflows/silenceskip.yml). Other forks can build personal copies. Only the maintainer repository generates the combined SHA256SUMS and attestations.

## Checks

The normal local build skips tests. To check the test files, run all automated tests and then build, use this **instead of** step 4.

```sh
pnpm run build:verified
```

The command stops at the first failed step. Run `pnpm run lint:tests` or `pnpm test` separately to investigate. These checks do not sign files or publish a release.

## Build a specific release

To build an exact release, copy its tag from [Releases](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/releases). In a fresh clone, after step 2, run for example:

```sh
git switch --detach v0.26.1-skip.20
pnpm install --frozen-lockfile
pnpm run build:skiptabs
```

To return to current development, run `git switch main` and repeat steps 3 and 4.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| A command is missing | Run `git --version`, `node --version` and `pnpm --version`. Install missing tools from step 1 and reopen the terminal. |
| PowerShell blocks a script | Open Command Prompt and run the commands there. |
| No package.json or missing script | Check your folder and tag. Run `pnpm run` to list available scripts. |
| Lockfile mismatch | Check that package.json and pnpm-lock.yaml come from the same commit. Keep the frozen lockfile check enabled. |
| No Windows file on Linux or vice versa | Local packaging targets one operating system. Use Actions for both. |
| The download contains another ZIP | The outer ZIP is the Actions artifact. Extract both layers before launching the Windows app. |

## Testing upstream changes

**Observe FreeTube development** runs daily at 05:37 UTC in the maintainer repository. Each new tip starts a 72-hour wait recorded on `upstream-observations`. The newest eligible tip merges into a separate `candidate/sync-*` branch. Conflicts and changes to workflow definitions require manual review.

**Validate FreeTube candidate** checks that branch with CI. Numbered releases and likely security or playback changes also trigger DEB and Windows portable ZIP builds. Classification uses tags, file paths and code changes. Review the comparison for missed changes. To request packages manually, run validation again on the candidate branch with the package option selected.

After testing, the repository owner can run **Approve FreeTube candidate** on main with the full candidate SHA and successful validation run ID. A changed main or candidate requires fresh validation. Publishing a release remains a separate manual action.
