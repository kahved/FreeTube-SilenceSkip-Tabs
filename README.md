# FreeTube SilenceSkip + Tabs

Browse in tabs while a video plays, and use SilenceSkip to speed through quiet pauses automatically.

[Download SkipTabs](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/releases/latest) · [Build from source](#build-from-source) · [Builds](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/actions/workflows/skiptabs-build.yml) · [Verify downloads](SECURITY.md#verify-a-candidate)

[Tabs and SilenceSkip](#tabs-and-silenceskip) · [File map](#file-map)

> [!NOTE]
> **AI-assisted development** — [kahved](https://github.com/kahved) maintains this fork. OpenAI’s ChatGPT and Codex generated and revised substantial parts of the SilenceSkip and Tabs code, tests, and build workflows. This disclosure covers the changes made in this fork.

## Tabs and SilenceSkip

- **Tabs (experimental)** — Keep a video playing while you search or browse in another tab. Starting another video pauses the first.
- **SilenceSkip** — Speed up quiet pauses automatically and see your estimated time saved.

![SkipTabs dark theme with multiple tabs and the SilenceSkip panel open over a playing video](docs/skiptabs-player.png)

SkipTabs 22. Local demo clip with an [Apollo 17 photograph from NASA](https://images.nasa.gov/details/as17-148-22727).

<details>
<summary>Quick guide</summary>

### Tab shortcuts

| Action | Mouse or keyboard |
| --- | --- |
| Open a tab | <kbd>+</kbd> or <kbd>Ctrl+T</kbd> |
| Open a link in the background | Middle-click or <kbd>Ctrl</kbd>+click an in-app link |
| Switch tabs | <kbd>Ctrl+Tab</kbd> or <kbd>Ctrl+Shift+Tab</kbd> |
| Close or reopen a tab | Click <kbd>×</kbd> or press <kbd>Ctrl+W</kbd> to close. Press <kbd>Ctrl+Shift+T</kbd> to reopen. |
| Organize tabs | Drag to reorder or right-click for more actions |

On macOS, use Command for the letter shortcuts. Each tab has its own back and forward history. Returning to a paused tab leaves it paused.

### Player settings

Open the **waveform button** in the player toolbar. **Skip silence** is on for new profiles and its switch stays at the bottom of the panel. The graph shows audio levels and the panel estimates time saved for this video and all time.

Set the threshold manually or turn on **Auto threshold**. Adjust the buffer on each side and the playback speed during silence. **Mute during speed-up** starts off. **Jump ahead** can skip quiet parts when audio has been analyzed ahead of playback.

### Memory and saved data

- **Open tabs.** Open up to 100 tabs. Background tabs load when first selected. Up to 15 recently used inactive pages stay ready for up to two hours. Older pages reload with their navigation history and saved video position. Playing videos and picture-in-picture stay loaded.
- **Session restore.** With watch and search history on, the first window opened at the home page saves addresses, titles, scroll offsets and playback positions locally. Additional windows use temporary tabs. Turning either history off clears the saved session.
- **Time saved.** With watch history on, SkipTabs stores savings for up to 99,000 videos locally. The least recently played records expire first. Use the gear next to **Skip silence** to clear these records or unlink them from watch history deletion. The lifetime total is kept. [Data and privacy](SECURITY.md#scope-and-data-flow)

Tabs and SilenceSkip are available in English, Turkish, German, French, Spanish, Brazilian Portuguese, Russian and Italian.

</details>

## Build from source

**Just want to use SkipTabs?** [Download a ready-to-use release](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/releases/latest). No developer tools required.

| I want to… | Where to start | Output |
| --- | --- | --- |
| Build on Windows x64 | [Build locally](BUILD.md#build-locally) | Portable ZIP |
| Build on Linux x64 | [Build locally](BUILD.md#build-locally) | AppImage and DEB |
| Choose packages from any computer | [GitHub Actions](BUILD.md#github-actions) | DEB, AppImage, RPM, Pacman, portable EXE, ZIP or 7z |

Pushes to `main` run [CI](.github/workflows/ci.yml) without packaging. Use **Build SkipTabs** for individual test packages. **Release SkipTabs** is a separate maintainer action.

Already have Git, Node.js 24.23.0 and pnpm 11.29.1 installed? Run these commands in PowerShell or a Linux terminal.

```sh
git clone https://github.com/kahved/FreeTube-SilenceSkip-Tabs.git
cd FreeTube-SilenceSkip-Tabs
pnpm install --frozen-lockfile
pnpm run build:skiptabs
```

The last command builds for **your operating system** and saves the packages in `build/`. It does not install or publish them.

[Step-by-step guide, tests and troubleshooting](BUILD.md) · [Verify release downloads](SECURITY.md#verify-a-candidate)

## File map

<details>
<summary><strong>📂 Click to show or hide all 79 files · [A] 48 added · [M] 31 modified</strong></summary>

Compared with [FreeTube at `5df96d4`](https://github.com/FreeTubeApp/FreeTube/tree/5df96d42f23adeb836de451f7d3787d053d2081e). Unchanged files are omitted.

`[A]` Added · `[M]` Modified

Select a filename to view its source on `main`. **Diff** shows how a modified file differs from FreeTube. [View all changes](https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main).

<pre>
.
├── .github/
│   └── workflows/
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/approve-upstream.yml">approve-upstream.yml</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/ci.yml">ci.yml</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/compress-images.yml">compress-images.yml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-67d1781ad28231cecfb6b80a5ab80556105951f5ddc6f785cc908de8f02b9ece">Diff</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/silenceskip.yml">silenceskip.yml</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/skiptabs-build.yml">skiptabs-build.yml</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/skiptabs-release.yml">skiptabs-release.yml</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/sync-upstream.yml">sync-upstream.yml</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/upstream-check.yml">upstream-check.yml</a>
│       └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/.github/workflows/validate-upstream.yml">validate-upstream.yml</a>
├── _scripts/
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/_scripts/build-silenceskip.mjs">build-silenceskip.mjs</a>
│   ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/_scripts/ebuilder.config.mjs">ebuilder.config.mjs</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-53bf028a60ad88cf600094808de277ef11cac5661f936fbab0590b6c1544d8df">Diff</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/_scripts/upstream-check.mjs">upstream-check.mjs</a>
│   └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/_scripts/upstream-sync.mjs">upstream-sync.mjs</a>
├── docs/
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/docs/silence-player.png">silence-player.png</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/docs/silence-skip.svg">silence-skip.svg</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/docs/skiptabs-player.png">skiptabs-player.png</a>
│   └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/docs/tabs.png">tabs.png</a>
├── src/
│   ├── main/
│   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/main/index.js">index.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-f4ca67281c6be819c2166841d7631ffd5316d4c3a3b40e01a512c4113a537b2c">Diff</a>
│   └── renderer/
│       ├── components/
│       │   ├── FtShakaVideoPlayer/
│       │   │   ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/FtShakaVideoPlayer.css">FtShakaVideoPlayer.css</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-e777e01816436c2d6b3db13f462968037dc25fc9eda34ed3ab6af66d01fbe487">Diff</a>
│       │   │   ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/FtShakaVideoPlayer.vue">FtShakaVideoPlayer.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-4708562f09a1793465c3555180b53f2c72781f06906916be74c679f55cf23922">Diff</a>
│       │   │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/SilenceGraph.css">SilenceGraph.css</a>
│       │   │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/SilenceGraph.vue">SilenceGraph.vue</a>
│       │   │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/SilenceMenu.css">SilenceMenu.css</a>
│       │   │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/SilenceMenu.vue">SilenceMenu.vue</a>
│       │   │   └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/FtShakaVideoPlayer/playerControls.js">playerControls.js</a>
│       │   └── TopNav/
│       │       └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/components/TopNav/TopNav.vue">TopNav.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-6a950248a3dd1d354d7388d5071f93419f6a3f9420e2b8dbb9fcfba79e72938d">Diff</a>
│       ├── helpers/
│       │   ├── api/
│       │   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/api/local.js">local.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-1aca19457989280a5e13502e407ffcdf56d19e2f218256e5ab0c7487d5a73f39">Diff</a>
│       │   ├── player/
│       │   │   ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/player/SabrSchemePlugin.js">SabrSchemePlugin.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-60b5fe5dfacc7ce53c4d8641098b056436ae696872f5ac3c11b6ddf98d6e9c57">Diff</a>
│       │   │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/player/sabrRouter.js">sabrRouter.js</a>
│       │   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/player/utils.js">utils.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-d0581b34e6c8a2346dee760597f6b637c9c264209e63665156e4479336e81a3d">Diff</a>
│       │   └── silence/
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/aac.js">aac.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/buffer.js">buffer.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/controller.js">controller.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/detector.js">detector.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/metrics.js">metrics.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/monitor.js">monitor.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/releases.js">releases.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/savings.js">savings.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/timeline.js">timeline.js</a>
│       │       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/track.js">track.js</a>
│       │       └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/helpers/silence/worker.js">worker.js</a>
│       ├── store/
│       │   └── modules/
│       │       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/store/modules/history.js">history.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-3bf44562186df289c5d2669c4ba4f7cba4a1284abcb8d3ccd81094637a47d571">Diff</a>
│       │       └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/store/modules/settings.js">settings.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-ef55248451a73d0a2680edeb9d5bbd8a6d0a3deaa89406c100d29fef7a45e497">Diff</a>
│       ├── tabs/
│       │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/tabs/TabPane.vue">TabPane.vue</a>
│       │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/tabs/Workspace.css">Workspace.css</a>
│       │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/tabs/Workspace.vue">Workspace.vue</a>
│       │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/tabs/navigation.js">navigation.js</a>
│       │   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/tabs/session.js">session.js</a>
│       │   └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/tabs/workspace.js">workspace.js</a>
│       ├── views/
│       │   ├── About/
│       │   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/views/About/About.vue">About.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-9c4eaa0c7dbd86efdb4cf53bc82be3946b27ea7abb95593f5ddb2869f760b34d">Diff</a>
│       │   ├── Channel/
│       │   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/views/Channel/Channel.vue">Channel.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-585c3571f059266bdce44a14bee3ad34e99ee36666eeb9ceca403567eb76a369">Diff</a>
│       │   ├── Playlist/
│       │   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/views/Playlist/Playlist.vue">Playlist.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-35a2895ddb42e64cc7c028bd3550a2edb8e3dccc22c15ebaedda3c10b0d99d84">Diff</a>
│       │   ├── Settings/
│       │   │   └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/views/Settings/Settings.vue">Settings.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-6782f8d5850ed5cb466383517b9a2c7c77734345658106eb79bc72b7566276b6">Diff</a>
│       │   └── Watch/
│       │       └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/views/Watch/Watch.js">Watch.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-74bc367e2058e8d53834d9259bb5ac7d1daa4a57f30e9a3e465d0e31855dba7e">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/App.vue">App.vue</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-ced5b2ce0d644f14fe87ef3e1da631789e049b0d092e6c7343ab1dbc6386ed48">Diff</a>
│       └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/src/renderer/main.js">main.js</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-43327789717151c5eebf012234fc09eb7ebc33e2f54128b1e0029d465d35a58f">Diff</a>
├── static/
│   └── locales/
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/de-DE.yaml">de-DE.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-1fc603cab2f6b35876734bb7b41deda0460547880ddd454209fd2a8d9b51c0dd">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/en-US.yaml">en-US.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-4eaadcc25bfbd7ab1ba912e36d5e1bcbab346cab59546a970df7546d5fb7a145">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/es.yaml">es.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-e4c1378f529ec78cdab553c44d2dfd01c0f90d8427154fc03b40f6125aa388c2">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/eu.yaml">eu.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-859a38fae7fc8eb5b471eba64fbf90fe123926db6d6679c580a6651d64c7b58e">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/fr-FR.yaml">fr-FR.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-ea939c047a98fbe89a87211b5cd67b316ce1fa6274ed3338f6d8134c917500ee">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/it.yaml">it.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-3c78cb183ee8bb5195c6e740376db670c97fc197a129027c3bba935987e0847a">Diff</a>
│       ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/ml.yaml">ml.yaml</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/pt-BR.yaml">pt-BR.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-11a36745c9d2e828548fdbe474ec120e8db2acc3a150bbcaf5fc68e1edc120df">Diff</a>
│       ├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/ru.yaml">ru.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-a2ad2144a4df6a8eb3381b824c82ed68977d782ac7b3f731cf584d3fd8b8bdde">Diff</a>
│       └── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/static/locales/tr.yaml">tr.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-fec1e36675244df55633b06011a7f901117cfebe9d526707583f9e2352a6f376">Diff</a>
├── tests/
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/tests/release.test.mjs">release.test.mjs</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/tests/sabr.test.mjs">sabr.test.mjs</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/tests/silence.test.mjs">silence.test.mjs</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/tests/tabs.test.mjs">tabs.test.mjs</a>
│   ├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/tests/upstream-check.test.mjs">upstream-check.test.mjs</a>
│   └── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/tests/upstream-sync.test.mjs">upstream-sync.test.mjs</a>
├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/BUILD.md">BUILD.md</a>
├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/CHANGELOG.md">CHANGELOG.md</a>
├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/README.md">README.md</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-b335630551682c19a781afebcf4d07bf978fb1f8ac04c6bf87428ed5106870f5">Diff</a>
├── [A] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/SECURITY.md">SECURITY.md</a>
├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/eslint.config.mjs">eslint.config.mjs</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-9601a8f6c734c2001be34a2361f76946d19a39a709b5e8c624a2a5a0aade05f2">Diff</a>
├── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/package.json">package.json</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-7ae45ad102eab3b6d7e7896acd08c427a9b25b346470d7bc6507b6481575d519">Diff</a>
└── [M] <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/blob/main/pnpm-lock.yaml">pnpm-lock.yaml</a> · <a href="https://github.com/kahved/FreeTube-SilenceSkip-Tabs/compare/5df96d42f23adeb836de451f7d3787d053d2081e...main#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb">Diff</a>
</pre>

</details>

---

## Original FreeTube documentation

The following sections describe the original FreeTube application, supported platforms, project resources and license.

<p align="center">
 <img alt="FreeTube" src="_icons/logoColor.svg" width="500">
</p>

FreeTube is an open source desktop YouTube player built with privacy in mind.
Use YouTube without advertisements and prevent Google from tracking you with their cookies and JavaScript.
Available for Windows (10 and later), Mac (macOS 13 and later) & Linux thanks to Electron.

<p align="center"><a href="https://github.com/FreeTubeApp/FreeTube/releases">Download FreeTube</a></p>
<p align="center">
  <a href="https://github.com/FreeTubeApp/FreeTube/actions/workflows/build.yml">
    <img alt='Build status' src="https://github.com/FreeTubeApp/FreeTube/actions/workflows/build.yml/badge.svg?branch=development" />
  </a>
  <a href="https://hosted.weblate.org/engage/free-tube/">
    <img src="https://hosted.weblate.org/widgets/free-tube/-/svg-badge.svg" alt="Translation status" />
  </a>
</p>

<hr>
<p align="center"><a href="#screenshots">Original FreeTube screenshots</a> &bull; <a href="#how-does-it-work">How does it work?</a> &bull; <a href="#features">Features</a> &bull; <a href="#download-links">Download Links</a> &bull; <a href="#contributing">Contributing</a> &bull; <a href="#localization">Localization</a> &bull; <a href="#contact">Contact</a> &bull; <a href="#donate">Donate</a> &bull; <a href="#license">License</a></p>
<p align="center"><a href="https://freetubeapp.io/">Website</a> &bull; <a href="https://docs.freetubeapp.io/">Documentation</a> &bull; <a href="https://docs.freetubeapp.io/faq/">FAQ</a> &bull; <a href="https://github.com/FreeTubeApp/FreeTube/discussions">Discussions</a></p>
<hr>

> [!NOTE] 
> FreeTube is currently in Beta. While it should work well for most users, there are still bugs and missing features that need to be addressed.
>
> If you have an idea or if you found a bug, please submit a [GitHub issue](https://github.com/FreeTubeApp/FreeTube/issues/new/choose) so that we can track it.  Please [search the existing issues](https://github.com/FreeTubeApp/FreeTube/issues?q=is%3Aissue+sort%3Arelevance-desc) before submitting to prevent duplicates!

## Screenshots

For the SkipTabs fork, see [Tabs and SilenceSkip](#tabs-and-silenceskip) above.

| The main FreeTube window |
| --- |
| ![FreeTube’s main window with the sidebar and a grid of videos](https://freetubeapp.io/images/FreeTube1.png) |

| Watching a video |
| --- |
| ![FreeTube’s watch page with the video player and related videos](https://freetubeapp.io/images/FreeTube2.png) |

| Settings |
| --- |
| ![FreeTube’s settings page showing General and Theme options](https://freetubeapp.io/images/FreeTube3.png) |

## How does it work?
FreeTube uses a built in extractor to grab and serve data / videos. The [Invidious API](https://github.com/iv-org/invidious) can also optionally be used. FreeTube does not use any official APIs to obtain data. While YouTube can still see your video requests, it can no
longer track you using cookies or JavaScript. Your subscriptions, playlists and history are stored locally on your computer and never sent out.

> [!IMPORTANT]  
> Using a VPN or Tor is highly recommended to hide your IP while using FreeTube.

## Features
* Watch videos without ads
* Use YouTube without Google tracking you using cookies and JavaScript
* Two extractor APIs to choose from (Built in or Invidious)
* Subscribe to channels without an account
* Connect to an externally setup proxy such as Tor
* View and search your local subscriptions, playlists and history
* Organize your subscriptions into "Profiles" to create a more focused feed
* Export & import subscriptions
* YouTube Trending
* YouTube Chapters
* Most popular videos page based on the set Invidious instance
* SponsorBlock
* DeArrow
* Open videos from your browser directly into FreeTube (with extension)
* Watch videos using an external player
* Full Theme support
* Make a screenshot of a video
* Multiple windows
* Mini Player (Picture-in-Picture)
* Keyboard shortcuts
* Option to show only family friendly content
* Show/hide functionality or elements within the app using the distraction free settings
* View channel posts

### Browser Extensions
The following extensions open YouTube links directly in FreeTube:

- [LibRedirect](https://libredirect.manerakai.com/)
- [RedirectTube](https://github.com/MStankiewiczOfficial/RedirectTube)

LibRedirect automatically redirect YouTube links to FreeTube.
> [!IMPORTANT]
> To ensure proper functionality, select FreeTube as Frontend in the Services settings of the extension.

RedirectTube, doesn’t automatically open YouTube links in FreeTube (although this feature can be enabled in the settings). Instead, it adds buttons to the toolbar and context menu, which you can click to open videos in FreeTube manually.

- Download LibRedirect from [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/libredirect/) (for Firefox based-browsers) or [developer's website](https://libredirect.manerakai.com/download_chromium.html) (for Chrome and Chromium-based browsers).

- Download RedirectTube from [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/redirecttube/) (for Firefox based-browsers) or [Chrome Web Store](https://chromewebstore.google.com/detail/redirecttube/jpbaggklodpddjcadlebabhiopjkjfjh) (for Chrome and Chromium-based browsers).

> [!NOTE]
> These extensions do not work on Linux portable builds!
>
> If you have issues with the extension working with FreeTube, please create an issue in this repository instead of the extension repository.

## Download Links
### Official Downloads

> [!CAUTION]
> FreeTube is only supported on Windows 10 and later, macOS 13 and above, and various Linux distributions. Installing it on unsupported systems may result in unexpected issues.

* [GitHub Releases](https://github.com/FreeTubeApp/FreeTube/releases)

* [FreeTube Website](https://freetubeapp.io/#download)

* Flatpak on Flathub: [Download](https://flathub.org/apps/details/io.freetubeapp.FreeTube) and [Source Code](https://github.com/flathub/io.freetubeapp.FreeTube)

#### Automated Builds (Nightly / Weekly)
> [!WARNING]
> Use these builds at your own risk. These are pre-release versions and are only intended for people that want to test changes early and are willing to accept that things could break from one build to another. 

Builds are automatically created from changes to our development branch via [GitHub Actions](https://github.com/FreeTubeApp/FreeTube/actions?query=workflow%3ABuild).

The first build with a green check mark is the latest build.  

> [!IMPORTANT]
> You will need to have a GitHub account to download these builds.

### Projects maintained by individual FreeTube team members
* Homebrew FreeTube (Apple Silicon only): [Install](https://github.com/PikachuEXE/homebrew-FreeTube)

* FreeTubeAndroid (FreeTube port for Android and PWA): [Download](https://github.com/MarmadileManteater/FreeTubeAndroid/releases) and [Source Code](https://github.com/MarmadileManteater/FreeTubeAndroid)

> [!IMPORTANT]
> These projects are related to FreeTube and are maintained by individual members of the FreeTube team. While they are not part of the main FreeTube project, they may be useful to FreeTube users. There may be issues when using these projects compared to the official builds. Any issues specific to these builds should be reported to their respective maintainers. Make sure you always try an [official download](https://github.com/freetubeapp/freetube/#official-downloads) before reporting your issue to us!

## Contributing
Thank you very much to the [People and Projects](https://docs.freetubeapp.io/credits/) that make FreeTube possible!

If you like to get your hands dirty and want to contribute, we would love to
have your help.  Send a pull request and someone will review your code. 

> [!IMPORTANT]
> Please follow the [Contribution Guidelines](https://github.com/FreeTubeApp/FreeTube/blob/development/CONTRIBUTING.md) before sending your pull request.

## Localization
<a href="https://hosted.weblate.org/engage/free-tube/">
<img src="https://hosted.weblate.org/widgets/free-tube/-/287x66-grey.png" alt="Translation status" />
</a>

We are actively looking for translations!  We use [Weblate](https://hosted.weblate.org/engage/free-tube/) to make it easy for translators to get involved.  Click on the badge above to learn how to get involved.

For the Linux Flatpak, the desktop entry comment string can be translated at our [Flatpak repository](https://github.com/flathub/io.freetubeapp.FreeTube/blob/master/io.freetubeapp.FreeTube.desktop).

## Contact
If you ever have any questions, feel free to ask it on our [Discussions](https://github.com/FreeTubeApp/FreeTube/discussions) page.  Alternatively, you can join our [Matrix Space](https://matrix.to/#/#freetubeapp:matrix.org).  

> [!IMPORTANT]
> Don't forget to check out the [rules](https://docs.freetubeapp.io/community/matrix/) before joining.

## Donate
If you enjoy using FreeTube, you're welcome to leave a donation using the following method.  

* Bitcoin Address: `1Lih7Ho5gnxb1CwPD4o59ss78pwo2T91eS`

While your donations are much appreciated, only donate if you really want to.  Donations are used for keeping the website up and running and eventual code signing costs. 

> [!TIP]
> If you are using the Invidious API then we recommend that you donate to the instance that you use. You can also donate to the [Invidious team](https://invidious.io/donate/) or the [Local API developer](https://github.com/sponsors/LuanRT).

## License
[![GNU AGPLv3 Image](https://www.gnu.org/graphics/agplv3-155x51.png)](https://www.gnu.org/licenses/agpl-3.0.html)  

FreeTube is Free Software: You can use, study share and improve it at your
will. Specifically you can redistribute and/or modify it under the terms of the
[GNU Affero General Public License](https://www.gnu.org/licenses/agpl-3.0.html) as
published by the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.
