import assert from 'node:assert/strict'
import test from 'node:test'
import { createSabrRouter } from '../src/renderer/helpers/player/sabrRouter.js'

test('identical SABR URLs stay with their player across interleaved requests and retries', () => {
  const router = createSabrRouter(() => 'aborted')
  const uri = 'sabr:video?formatId=137'
  const a = { uris: [uri] }
  const b = { uris: [uri] }
  const first = router.filterFor((...args) => ['A', ...args])
  first(1, a)
  const second = router.filterFor(() => 'B')
  second(1, b)
  const args = [uri, a, 1, () => {}, () => {}, {}]
  assert.equal(router.dispatch(uri, b), 'B')
  assert.deepEqual(router.dispatch(...args), ['A', ...args])
  assert.deepEqual(router.dispatch(...args), ['A', ...args])
  assert.equal(router.dispatch(uri, { uris: [uri] }), 'aborted')
  const ordinary = { uris: ['https://example.org/'] }
  first(1, ordinary)
  assert.equal(router.dispatch(uri, ordinary), 'aborted')
})
