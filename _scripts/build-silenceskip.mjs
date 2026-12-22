import { Arch, build, Platform } from 'electron-builder'
import config from './ebuilder.config.mjs'
import pkg from '../package.json' with { type: 'json' }

const windows = process.platform === 'win32'
if (!windows && process.platform !== 'linux') throw new Error('Use a Linux or Windows x64 runner')
const name = `FreeTube-${pkg.version.replace('-skip.', '-SkipTabs-')}`
const platform = windows ? Platform.WINDOWS : Platform.LINUX
const supported = windows ? ['zip', '7z', 'portable'] : ['AppImage', 'deb', 'rpm', 'pacman']
const defaults = windows ? ['zip'] : ['AppImage', 'deb']

const formats = process.env.SKIPTABS_TARGETS?.trim().split(/ +/) ?? defaults
if (formats.some(format => !supported.includes(format))) throw new Error('Invalid package selection')

await build({
  targets: platform.createTarget(formats, Arch.x64),
  config: {
    ...config,
    // Linux package revisions must increase across local builds and separate Actions workflows.
    ...(windows ? {} : { buildNumber: process.env.BUILD_NUMBER || String(Date.now()) }),
    appImage: { artifactName: name + '-x86_64.AppImage' },
    deb: {
      ...config.deb,
      maintainer: 'kahved <kahved@users.noreply.github.com>',
      artifactName: name + '-amd64.deb'
    },
    rpm: { ...config.rpm, artifactName: name + '-x86_64.rpm' },
    pacman: { compression: 'xz', artifactName: name + '-x86_64.pkg.tar.xz' },
    portable: { artifactName: name + '-Portable-x64.exe' },
    win: { ...config.win, artifactName: name + '-Portable-x64.${ext}' },
    publish: null,
    electronDist: process.env.FREETUBE_ELECTRON_DIST || undefined
  },
  publish: 'never'
})
