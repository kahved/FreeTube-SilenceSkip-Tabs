import assert from 'node:assert/strict'
import test from 'node:test'
import { clearRemoteWatches, playerControls } from '../src/renderer/components/FtShakaVideoPlayer/playerControls.js'
import { claimSession, savedPage, current, evictionCandidates, idleMs, internalPath, limit, makeTab, move, restore, videoLabel, visit } from '../src/renderer/tabs/session.js'

test('two tabs at the same URL have independent navigation and scroll positions', () => {
  const one = makeTab('/watch/1')
  const two = makeTab('/watch/1')
  assert.notEqual(one.id, two.id)
  current(one).y = 500
  visit(one, '/search/a')
  assert.equal(two.index, 0)
  assert.equal(current(two).y, 0)
  one.index--
  assert.equal(current(one).y, 500)
  visit(one, '/channel/a')
  assert.deepEqual(one.pages.map(p => p.path), ['/watch/1', '/channel/a'])
})

test('replace does not append and long histories stay bounded', () => {
  const tab = makeTab('/')
  for (let i = 0; i < 120; i++) visit(tab, '/watch/' + i)
  visit(tab, '/settings', true)
  assert.equal(tab.pages.length, 100)
  assert.equal(current(tab).path, '/settings')
  assert.equal(tab.pages[0].path, '/watch/20')
})

test('dragging tabs retains page state, unknown drops do nothing', () => {
  const a = makeTab('/subscriptions')
  const b = makeTab('/watch/2')
  current(b).time = 42
  const list = [a, b]
  move(list, a.id, b.id)
  move(list, 'missing', a.id)
  assert.equal(list[0], b)
  assert.equal(current(list[0]).time, 42)
})

test('a saved session restores only valid local pages and never live players', () => {
  const raw = JSON.stringify({
    pages: [
      { path: 'https://example.com' },
      { path: '/unknown' },
      { path: '/watch/42', time: 14, y: 91, playing: true },
      { path: '/subscriptions' }
    ],
    index: 2
  })
  const data = restore(raw, path => path !== '/unknown')
  assert.equal(data.tabs.length, 2)
  assert.equal(data.active, data.tabs[0])
  assert.equal(current(data.active).time, 14)
  assert.equal(current(data.active).y, 91)
  assert.equal(data.active.playing, undefined)
  assert.equal(data.active.router, undefined)
})

test('reject malformed sessions, external links and excessive tab counts', () => {
  assert.equal(internalPath('//example.org'), false)
  assert.equal(internalPath('javascript:alert(1)'), false)
  assert.equal(restore('{', () => true).tabs.length, 0)
  assert.equal(limit, 100)
  const pages = Array(limit + 1).fill({ path: '/history', time: -1 })
  const { tabs } = restore(JSON.stringify({ pages }), () => true)
  assert.equal(tabs.length, limit)
  assert.equal(current(tabs[0]).time, 0)
})

test('video tabs never display an opaque ID or raw link while loading', () => {
  const path = '/watch/MgJkyCDs6-w?timestamp=10'
  for (const text of ['', '  ', 'MgJkyCDs6-w', 'https://youtu.be/MgJkyCDs6-w']) {
    assert.equal(videoLabel(path, text, 'Video'), 'Video')
  }
  assert.equal(videoLabel(path, '  Real   title ', 'Video'), 'Real title')
  assert.equal(videoLabel('/trending', '', 'Video'), null)
})

test('rebuilding controls in one tab survives closing another player', () => {
  const registry = {
    registerElement (name, factory) {
      assert.equal(name, 'ft_silence')
      assert.equal(this.factory, undefined)
      this.factory = factory
    }
  }
  class EmptyElement {}
  const first = { value: {} }
  const second = { value: {} }
  const a = playerControls(registry, first, EmptyElement)
  const b = playerControls(registry, second, EmptyElement)
  const render = container => registry.factory.create(null, { getVideoContainer: () => container.value })
  a.registerElement('ft_silence', { create: () => 'A' })
  b.registerElement('ft_silence', { create: () => 'B' })
  assert.equal(render(first), 'A')
  assert.equal(render(second), 'B')
  b.release()
  assert.equal(render(first), 'A')
  assert.ok(render(second) instanceof EmptyElement)
  a.release()
  assert.ok(render(first) instanceof EmptyElement)
})

test('keep playback and the 15 most recent idle pages when 100 tabs are open', () => {
  assert.equal(idleMs, 7200000)
  const background = Array.from({ length: 99 }, (_, i) => i)
  const candidates = evictionCandidates(background.values(), id => id === 0 || id === 2)
  assert.deepEqual(candidates, background.slice(1, -15).filter(id => id !== 2))
  assert.deepEqual(evictionCandidates(background.slice(-15), () => false), [])
})

test('disposing a video cancels every remote watch on that element only', async () => {
  const calls = []
  const video = { remote: { cancelWatchAvailability (...args) { calls.push([this, args]) } } }
  await clearRemoteWatches(video)
  assert.equal(calls.length, 1)
  assert.equal(calls[0][0], video.remote)
  assert.deepEqual(calls[0][1], [])
})

test('unavailable or disabled remote playback does not interrupt teardown', async () => {
  await clearRemoteWatches(null)
  await clearRemoteWatches({})
  await clearRemoteWatches({ remote: { cancelWatchAvailability () { throw new Error('detached') } } })
  await clearRemoteWatches({ remote: { cancelWatchAvailability: () => Promise.reject(new Error('disabled')) } })
})

test('only the first window owns a session until it closes', async () => {
  let busy = false
  const locks = {
    async request (name, options, withLock) {
      assert.equal(options.ifAvailable, true)
      if (busy) return withLock(null)
      busy = true
      await withLock({ name })
      busy = false
    }
  }
  const owner = Promise.withResolvers()
  assert.equal(await claimSession(locks, 'tabs', owner.promise), true)
  assert.equal(await claimSession(locks, 'tabs', Promise.resolve()), false)
  owner.resolve()
  await owner.promise
  assert.equal(await claimSession(locks, 'tabs', Promise.resolve()), true)
  assert.equal(await claimSession(undefined, 'tabs', Promise.resolve()), false)
})

test('persist video titles without saving unrelated page labels or live state', () => {
  const page = savedPage({ path: '/watch/42', title: '  My   video ', time: 4, y: 9, playing: true })
  const raw = JSON.stringify({ pages: [page, { path: '/watch/2', title: {} }], index: 0 })
  const { tabs } = restore(raw, () => true)
  assert.equal(current(tabs[0]).title, 'My video')
  assert.equal(current(tabs[1]).title, '')
  assert.equal(page.playing, undefined)
  assert.equal(savedPage({ path: '/search/foo', title: 'query' }).title, undefined)
})

test('channel and playlist titles refresh independently across sessions', () => {
  const pages = ['/channel/UC123/videos?sort=new', '/playlist/PL123'].map(path => savedPage({ path, title: 'Old' }))
  const { tabs } = restore(JSON.stringify({ pages }), () => true)
  assert.deepEqual(tabs.map(tab => current(tab).title), ['Old', 'Old'])
  current(tabs[1]).title = 'New playlist'
  const updated = tabs.map(tab => savedPage(current(tab)))
  assert.deepEqual(updated.map(page => page.title), ['Old', 'New playlist'])
  assert.equal(savedPage({ path: '/channel/UC123', title: 'UC123' }).title, undefined)
  assert.equal(savedPage({ path: '/playlist/PL123', title: 'https://example.com' }).title, undefined)
})
