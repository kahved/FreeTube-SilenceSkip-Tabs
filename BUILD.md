# Build FreeTube SilenceSkip + Tabs

A build turns source code into files you can run or install. If you only want the app, [download a release](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/releases/latest).

**Choose one route.** A local build uses your current operating system. GitHub Actions uses two remote computers to build both platforms.

| Where you build | What you get |
| --- | --- |
| [Windows x64](#windows) | Portable ZIP for Windows |
| [Linux x64](#linux) | AppImage and Debian package for Linux |
| [GitHub Actions](#github-actions) | Windows ZIP, Linux AppImage and DEB |

SkipTabs targets x64 Intel and AMD computers. There is no SkipTabs macOS or ARM package. You can use Actions from a Mac to build the Windows and Linux packages.

## Windows

1. Install [Git for Windows](https://git-scm.com/download/win) and [Node.js 24.23.0 for Windows x64](https://nodejs.org/dist/v24.23.0/node-v24.23.0-x64.msi). Keep npm enabled in the Node.js installer.
2. Open a new **Command Prompt** (search for `cmd` in Start). Run the following line to install pnpm, the tool that downloads project dependencies.

```bat
npm install --global pnpm@11.29.1
```

3. Continue to [Build locally](#build-locally) in the same window.

## Linux

On Debian or Ubuntu, open Terminal and install Git and packaging tools. These two commands require administrator access.

```sh
sudo apt update
sudo apt install git build-essential python3 curl xz-utils
```

Install [Node.js 24.23.0](https://nodejs.org/dist/v24.23.0/) with npm. If you already use nvm, run `nvm install 24.23.0` and then `nvm use 24.23.0`. Otherwise, you can install the official Linux x64 archive in your home directory with the following commands. Run them one at a time.

```sh
mkdir -p "$HOME/skiptabs-tools"
cd "$HOME/skiptabs-tools"
curl -fLO https://nodejs.org/dist/v24.23.0/node-v24.23.0-linux-x64.tar.xz
curl -fLO https://nodejs.org/dist/v24.23.0/SHASUMS256.txt
grep '  node-v24.23.0-linux-x64.tar.xz$' SHASUMS256.txt | sha256sum -c -
```

Continue only if the check prints `OK`.

```sh
tar -xf node-v24.23.0-linux-x64.tar.xz
export PATH="$HOME/skiptabs-tools/node-v24.23.0-linux-x64/bin:$PATH"
cd "$HOME"
```

The PATH change lasts for this terminal session. Repeat the export line if you open another terminal. With either Node.js installation method, install pnpm as your regular user.

```sh
npm install --global pnpm@11.29.1
```

## Build locally

**1. Check your tools.** Run each line separately. Expect a Git version, `v24.23.0`, `11.29.1` and either `win32 x64` or `linux x64`. If you see a different platform or architecture, use [GitHub Actions](#github-actions).

```sh
git --version
node --version
pnpm --version
node -p "process.platform + ' ' + process.arch"
```

**2. Download the source.** Open a terminal in a writable folder where you want the project. If you already cloned it, open the existing project folder instead.

```sh
git clone https://github.com/kahved/FreeTube-SilenceSkip-Tabs.git
cd FreeTube-SilenceSkip-Tabs
```

This gets the latest code on main. For a published version, see [Older releases](#older-releases) before continuing.

**3. Install dependencies.** This downloads the versions recorded in `pnpm-lock.yaml` without rewriting it. Stay in the project folder. The first build also needs an internet connection.

```sh
pnpm install --frozen-lockfile
```

**4. Build the packages.** Run one command.

```sh
pnpm run build:skiptabs
```

`pnpm run` looks up a named script in [package.json](package.json). `build:skiptabs` is the name we chose. It bundles FreeTube and runs [the SkipTabs packager](_scripts/build-silenceskip.mjs). You do not need to choose a platform or run a separate packaging command. The upstream `pnpm run build` has different targets.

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

## Older releases

To build an exact release, copy its tag from [Releases](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/releases). In a fresh clone, after step 2, run for example:

```sh
git switch --detach v0.26.1-skip.18
pnpm install --frozen-lockfile
pnpm run build:silenceskip
```

The older command also works on current main. For tags before skip.16, such as skip.15, replace the last line with `pnpm run pack` followed by `node _scripts/build-silenceskip.mjs`. Check that tag’s workflow for tool versions. To return to current development, run `git switch main` and repeat steps 3 and 4.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| A command is missing | Reopen the terminal and repeat step 1. On Linux restore the PATH line if you used the archive. |
| PowerShell blocks a script | Open Command Prompt and run the commands there. |
| No package.json or missing script | Check your folder and tag. Run `pnpm run` to list available scripts. |
| Lockfile mismatch | Check that package.json and pnpm-lock.yaml come from the same commit. Keep the frozen lockfile check enabled. |
| No Windows file on Linux or vice versa | Local packaging targets one operating system. Use Actions for both. |
| The download contains another ZIP | The outer ZIP is the Actions artifact. Extract both layers before launching the Windows app. |
