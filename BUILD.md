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

On Linux choose one of the two files. Building alone does not install the app. Local builds can share a profile with an installed SkipTabs release. Close SkipTabs before testing.

## GitHub Actions

Use this route to build both platforms without installing development tools.

1. Sign in to GitHub. Open [the SkipTabs repository](https://github.com/kahved/FreeTube-SilenceSkip-Tabs) and choose **Fork**. If you already have a FreeTube fork, check that its main branch contains the SkipTabs code.
2. Open **Actions** in your own repository. Enable workflows if prompted.
3. Select **SilenceSkip verification**. Click **Run workflow**, choose **main**, leave **Publish** unchecked and start the run.
4. Open the new run. Wait for both build jobs to succeed. The provenance and publication jobs are restricted to the maintainer’s repository and are skipped in other forks.
5. In the run summary, scroll to **Artifacts**. Download **packages-windows-2022** or **packages-ubuntu-24.04**, or both.
6. Extract the downloaded artifact ZIP first. On Windows, extract the inner Portable ZIP too. On Linux, choose the AppImage or DEB.

This produces personal builds. For maintainer-signed build provenance, use [published downloads](SECURITY.md#verify-a-candidate).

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
