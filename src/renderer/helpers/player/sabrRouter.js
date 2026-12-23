// Shaka registers schemes globally, but runs request filters per player.
// URLs can be identical even when the playback sessions are different.
export function createSabrRouter(abort) {
  const handlers = new WeakMap()

  /** @param {shaka.extern.SchemePlugin} handler */
  function filterFor(handler) {
    return (_type, request) => {
      if (request.uris.some(uri => uri.startsWith('sabr:'))) {
        handlers.set(request, handler)
      }
    }
  }

  /** @type {shaka.extern.SchemePlugin} */
  function dispatch(uri, request, ...args) {
    const handler = handlers.get(request)
    return handler ? handler(uri, request, ...args) : abort()
  }

  return { filterFor, dispatch }
}
