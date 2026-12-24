// Shaka shares each control registry across all videos in the window.
// Keep the registered factories independent of any one Vue component.
const registries = new WeakMap()

function dispatcher(factories, EmptyElement) {
  return {
    create(parent, controls) {
      const factory = factories.get(controls.getVideoContainer())
      return factory ? factory.create(parent, controls) : new EmptyElement(parent, controls)
    }
  }
}

export function playerControls(registry, container, EmptyElement) {
  let entries = registries.get(registry)
  if (!entries) {
    entries = new Map()
    registries.set(registry, entries)
  }

  return {
    registerElement(name, factory) {
      let factories = entries.get(name)
      if (!factories) {
        factories = new WeakMap()
        registry.registerElement(name, dispatcher(factories, EmptyElement))
        entries.set(name, factories)
      }
      factories.set(container.value, factory)
    },
    release() {
      for (const factories of entries.values()) {
        factories.delete(container.value)
      }
    }
  }
}

// Shaka can leave an earlier availability callback registered after UI teardown.
// Omitting the ID clears all watches on this retiring element only.
export async function clearRemoteWatches(video) {
  try {
    await video?.remote?.cancelWatchAvailability()
  } catch {
    // Remote playback may already be disabled or the document detached.
  }
}
