import assert from 'node:assert/strict'
import test from 'node:test'
import { classify, eligible, verifyApproval } from '../_scripts/upstream-sync.mjs'

const day = 86400
const history = [{ tip: 'c', seen: day }, { tip: 'b', seen: 0 }, { tip: 'a', seen: -day }]
const yes = () => true
const no = () => false

test('use the newest observed development tip that completed 72 hours', () => {
  assert.equal(eligible(history, 3 * day - 1, yes, no), 'a')
  assert.equal(eligible(history, 3 * day, yes, no), 'b')
  assert.equal(eligible(history, 4 * day, yes, no), 'c')
  assert.equal(eligible(history, 3 * day, yes, id => id === 'b'), undefined)
})

test('a rewrite or a fresh observation cannot borrow an older timestamp', () => {
  assert.equal(eligible(history, 3 * day, no, no), undefined)
  assert.equal(eligible(history.slice(0, 1), day, yes, no), undefined)
})

test('package releases and likely playback or security changes, flag uncertainty', () => {
  assert.equal(classify([], '', ['v1.2.3-beta']), 'Numbered release v1.2.3-beta')
  assert.equal(classify(['src/player.js'], '+video.seek()', []), 'Playback changes')
  assert.equal(classify(['src/main/index.js'], '-nodeIntegration: true', []), 'Security-sensitive changes')
  assert.equal(classify(['pnpm-lock.yaml'], '', []), 'Review impact')
  assert.equal(classify(['static/locales/tr.yaml'], '', []), 'Routine')
})

test('promotion binds a successful validation to both parents and the exact branch tip', () => {
  const base = 'a'.repeat(40)
  const tip = 'b'.repeat(40)
  const approved = 'c'.repeat(40)
  const run = {
    head_sha: approved,
    head_branch: 'candidate/sync-' + base + '-' + tip,
    path: '.github/workflows/validate-upstream.yml',
    event: 'workflow_dispatch',
    conclusion: 'success',
    head_repository: { full_name: 'kahved/FreeTube-SilenceSkip-Tabs' }
  }
  const check = (changes = {}, main = base, candidate = approved, parents = [base, tip]) =>
    verifyApproval({ ...run, ...changes }, approved, main, parents, candidate)
  check()
  for (const changes of [{ conclusion: 'failure' }, { path: 'other' }, { head_sha: base },
    { head_repository: null }, { head_branch: 'main' }, { event: 'push' }]) {
    assert.throws(() => check(changes))
  }
  assert.throws(() => check({}, tip))
  assert.throws(() => check({}, base, tip))
  assert.throws(() => check({}, base, approved, [base, tip, tip]))
})
