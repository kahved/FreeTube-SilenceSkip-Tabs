const limit = 99000
const records = new Map()
const dirty = new Map()
let connection
let timer
let queue = Promise.resolve()
let total = 0
let pending = 0
const channel = typeof window === 'undefined' ? null : new BroadcastChannel('skip-savings-v1')

function request(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function transaction(work, mode = 'readonly') {
  if (!connection) {
    const open = indexedDB.open('skip-savings', 1)
    open.onupgradeneeded = () => {
      open.result.createObjectStore('videos', { keyPath: 'id' }).createIndex('recent', 'seen')
      open.result.createObjectStore('stats')
    }
    connection = request(open)
  }
  const db = await connection
  const tx = db.transaction(['videos', 'stats'], mode)
  const done = new Promise((resolve, reject) => {
    tx.oncomplete = resolve
    tx.onabort = () => reject(tx.error)
  })
  try {
    const result = await work(tx.objectStore('videos'), tx.objectStore('stats'))
    await done
    return result
  } catch (err) {
    try { tx.abort() } catch {}
    await done.catch(() => {})
    throw err
  }
}

function enqueue(job) {
  queue = queue.then(job).catch(error => {
    connection = null
    console.warn('SilenceSkip storage unavailable', error)
  })
  return queue
}

function legacy() {
  try { return Number(localStorage.getItem('silenceSkip.savedMs.v1')) || 0 } catch { return 0 }
}

function refresh() {
  return enqueue(async () => {
    const entries = [...records]
    const [sum, ...rows] = await transaction((videos, stats) => Promise.all([
      request(stats.get('total')), ...entries.map(([id]) => request(videos.get(id)))
    ]))
    total = sum ?? legacy()
    entries.forEach(([, entry], i) => { entry.ms = rows[i]?.ms ?? 0 })
  })
}

function forget(id) {
  for (const [key, entry] of records) {
    if (id == null || id === key) {
      entry.ms = 0
      dirty.delete(key)
    }
  }
}
if (channel) {
  channel.onmessage = ({ data }) => {
    if (data.clear) forget(data.id)
    if (records.size) refresh()
  }
  window.addEventListener('pagehide', flushSavings)
}

export function flushSavings() {
  clearTimeout(timer)
  timer = null
  return enqueue(async () => {
    const delta = pending
    const changes = [...dirty]
    if (!delta && !changes.length) return
    const updated = new Map()
    const sum = await transaction(async (videos, stats) => {
      const next = ((await request(stats.get('total'))) ?? legacy()) + delta
      if (delta) stats.put(next, 'total')
      let added = false
      for (const [id, change] of changes) {
        const old = await request(videos.get(id))
        if (!old && !change.ms) continue
        added ||= !old
        const ms = (old?.ms ?? 0) + change.ms
        videos.put({ id, ms, seen: Math.max(old?.seen ?? 0, change.seen) })
        updated.set(id, ms)
      }
      if (added) {
        let excess = (await request(videos.count())) - limit
        while (excess-- > 0) {
          const { primaryKey: id } = await request(videos.index('recent').openKeyCursor())
          await request(videos.delete(id))
          updated.set(id, 0)
        }
      }
      return next
    }, 'readwrite')
    total = sum
    pending -= delta
    for (const [id, change] of changes) {
      const entry = records.get(id)
      if (entry) entry.ms = updated.get(id) ?? 0
      const current = dirty.get(id)
      if (current === change) dirty.delete(id)
      else if (current) current.ms -= change.ms
      if (!entry?.refs && !dirty.has(id)) records.delete(id)
    }
    channel?.postMessage({})
  })
}

export function trackSavings(id, enabled) {
  const entry = records.get(id) ?? { ms: 0, refs: 0 }
  records.set(id, entry)
  entry.refs++
  let session = 0
  refresh()
  function add(seconds) {
    if (!(seconds > 0 && Number.isFinite(seconds))) return
    const ms = seconds * 1000
    pending += ms
    session += ms
    if (enabled()) dirty.set(id, { ms: (dirty.get(id)?.ms ?? 0) + ms, seen: Date.now() })
    timer ??= setTimeout(flushSavings, 30000)
  }
  return {
    add,
    touch() {
      if (enabled()) dirty.set(id, { ms: dirty.get(id)?.ms ?? 0, seen: Date.now() })
    },
    snapshot() {
      const video = enabled() ? entry.ms + (dirty.get(id)?.ms ?? 0) : session
      return { video: Math.floor(video / 1000), total: Math.floor((total + pending) / 1000) }
    },
    flush: flushSavings,
    close() {
      entry.refs--
      if (!entry.refs && !dirty.has(id)) records.delete(id)
      return flushSavings()
    }
  }
}

export function linked() {
  try { return localStorage.getItem('skip.linkHistory') !== 'false' } catch { return true }
}

export function clearSavings(id) {
  let success = false
  return enqueue(async () => {
    await transaction(videos => request(id == null ? videos.clear() : videos.delete(id)), 'readwrite')
    forget(id)
    channel?.postMessage({ clear: true, id })
    success = true
  }).then(() => success)
}

export function countSavings() {
  return transaction(videos => request(videos.count()))
}
