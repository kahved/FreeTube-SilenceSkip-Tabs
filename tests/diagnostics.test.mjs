import assert from 'node:assert/strict'
import test from 'node:test'
import { probes, sample, markSwitch, setRecording } from '../src/renderer/tabs/diagnostics.js'

test('only numeric measurements leave the player, including paused ranges after a gap', () => {
  const video = {
    src: 'private',
    paused: true,
    currentTime: 10,
    buffered: { length: 3, start: i => [0, 5, 20][i], end: i => [3, 15, 22][i] },
    getVideoPlaybackQuality: () => ({ droppedVideoFrames: 3, totalVideoFrames: 101 })
  }
  probes.set(video, () => ({ worker: true, bytes: 256 }))
  const row = sample(100, 2, [video], { cpuPercent: 3, rssMiB: 100, name: 'private' })
  assert.equal(row.pausedAheadSec, 7)
  assert.equal(row.frames, 101)
  assert.equal(row.dropped, 3)
  assert.equal(row.workers, 1)
  assert.equal(row.cacheBytes, 256)
  assert.equal(JSON.stringify(row).includes('private'), false)
})

test('switches outside the measurement window add no animation callbacks', () => {
  setRecording(false)
  assert.equal(markSwitch(true), undefined)
})
