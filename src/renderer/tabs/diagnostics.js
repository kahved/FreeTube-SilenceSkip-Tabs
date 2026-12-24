// Test build only. Never store references to a video in the exported samples.
export const probes = new WeakMap()
export let recording = false
let generation = 0
let switches = []

export function setRecording(enabled) {
  recording = enabled
  generation++
  switches = []
}

export function markSwitch(warm) {
  if (!recording) return
  const start = performance.now()
  const current = generation
  return () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (recording && current === generation && switches.length < 100) {
      switches.push({ warm, ms: Math.round(performance.now() - start) })
    }
  }))
}

export function sample(tabs, mounted, videos, metrics) {
  const row = {
    tabs,
    mounted,
    videos: videos.length,
    playing: 0,
    workers: 0,
    cacheBytes: 0,
    pausedAheadSec: 0,
    dropped: 0,
    frames: 0,
    rssMiB: metrics.rssMiB,
    cpuPercent: metrics.cpuPercent,
    heapMiB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
    switches: switches.splice(0)
  }
  for (const video of videos) {
    const probe = probes.get(video)?.()
    row.workers += Number(!!probe?.worker)
    row.cacheBytes += probe?.bytes ?? 0
    if (!video.paused && !video.ended) row.playing++
    const quality = video.getVideoPlaybackQuality()
    row.frames += quality.totalVideoFrames
    row.dropped += quality.droppedVideoFrames
    if (video.paused) {
      const buffered = video.buffered
      for (let i = 0; i < buffered.length; i++) {
        row.pausedAheadSec += Math.max(0, buffered.end(i) - Math.max(video.currentTime, buffered.start(i)))
      }
    }
  }
  row.pausedAheadSec = Math.round(row.pausedAheadSec)
  return row
}
