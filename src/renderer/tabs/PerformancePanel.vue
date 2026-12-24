<template>
  <aside
    v-if="open"
    class="performancePanel"
  >
    <strong>{{ heading }}</strong>
    <pre>{{ display }}</pre>
    <button
      type="button"
      :disabled="!samples.length"
      @click="copy"
    >
      {{ copyLabel }}
    </button>
    <button
      type="button"
      @click="stop"
    >
      {{ t('Close') }}
    </button>
  </aside>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { sample, setRecording } from './diagnostics'

const props = defineProps({
  tabs: { type: Number, required: true },
  mounted: { type: Number, required: true }
})
const { t } = useI18n()
const open = ref(false)
const copied = ref(false)
const samples = shallowRef([])
const display = ref('')
const heading = computed(() => 'SkipTabs · F8 · ' + samples.value.length + ' / 900')
const copyLabel = computed(() => (copied.value ? '✓' : t('Copy')) + ' JSON')
let timer
let session = 0

function stop() {
  session++
  clearTimeout(timer)
  setRecording(false)
  open.value = false
  samples.value = []
  display.value = ''
  copied.value = false
}

async function read(id, start) {
  try {
    const metrics = await window.ftElectron.sampleResources()
    if (session !== id) return
    const videos = document.querySelectorAll('[data-tab-pane] video.player')
    const row = sample(props.tabs, props.mounted, videos, metrics)
    if (!samples.value.length) row.cpuPercent = null
    const entry = { ms: Math.round(performance.now() - start), ...row }
    copied.value = false
    samples.value = [...samples.value, entry]
    display.value = Object.entries(entry).map(([key, value]) =>
      key + '  ' + (key === 'switches' ? value.length : value ?? '—')).join('\n')
    if (samples.value.length < 900) timer = setTimeout(() => read(id, start), 2000)
    else setRecording(false)
  } catch {
    if (session === id) {
      display.value = '⚠ IPC / F8'
      setRecording(false)
    }
  }
}

function toggle(event) {
  if (event.key !== 'F8' || event.repeat) return
  event.preventDefault()
  if (open.value) return stop()
  open.value = true
  setRecording(true)
  read(++session, performance.now())
}

async function copy() {
  try {
    await navigator.clipboard.writeText(JSON.stringify({ schema: 1, samples: samples.value }))
    copied.value = true
  } catch {
    display.value = t('Clipboard.Copy failed')
  }
}

onMounted(() => window.addEventListener('keydown', toggle))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', toggle)
  stop()
})
</script>

<style scoped src="./PerformancePanel.css" />
