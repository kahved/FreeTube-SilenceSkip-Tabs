<template>
  <PerformancePanel
    :tabs="tabs.length"
    :mounted="mounted.length"
  />
  <div
    class="tabDock"
    @keydown.esc="menu = null"
  >
    <button
      v-if="overflow"
      class="tabScroll"
      :disabled="!before"
      :title="'‹ ' + before"
      @click="scrollTabs(-1)"
    >
      {{ '‹ ' + before }}
    </button>
    <div
      ref="rail"
      class="tabRail"
      @scroll.passive="measure"
      @wheel="wheel"
    >
      <div
        v-for="tab in tabs"
        :id="'strip-' + tab.id"
        :key="tab.id"
        class="tabItem"
        :class="{ chosen: tab.id === selected, target: hover === tab.id }"
        draggable="true"
        @dragstart.stop="drag = tab.id"
        @dragover.prevent="hover = tab.id"
        @drop.prevent="run('move', tab, { id: drag })"
        @dragend="drag = hover = ''"
        @contextmenu.stop.prevent="showMenu($event, tab)"
        @mousedown.middle.prevent
        @auxclick.middle.stop.prevent="run('close', tab)"
      >
        <button
          class="tabName"
          :aria-pressed="tab.id === selected"
          :title="tab.progress ? label(tab) + ' · ' + tab.progress.label : label(tab)"
          @click="run('select', tab)"
        >
          <span class="tabTitle">{{ label(tab) }}</span>
          <svg
            v-if="tab.playing"
            class="speaker"
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
          >
            <path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2z" />
            <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15 8q4 4 0 8M18 5q7 7 0 14" />
          </svg>
          <span
            v-if="tab.progress"
            class="elapsed"
            :style="{ width: tab.progress.percent + '%' }"
          />
        </button>
        <button
          :title="t('Tabs.Close') + ' (Ctrl+W)'"
          @click="run('close', tab)"
        >
          {{ symbols.close }}
        </button>
      </div>
    </div>
    <button
      v-if="overflow"
      class="tabScroll"
      :disabled="!after"
      :title="'› ' + after"
      @click="scrollTabs(1)"
    >
      {{ '› ' + after }}
    </button>
    <button
      class="addTab"
      :title="t('Tabs.New') + ' (Ctrl+T)'"
      @click="run('open')"
      @contextmenu.prevent.stop="run('reopen')"
    >
      {{ symbols.add }}
    </button>
    <div
      v-if="menu"
      class="tabMenu"
      :style="{ left: menu.x + 'px', top: menu.y + 'px' }"
    >
      <button
        v-for="[action, caption] in choices"
        :key="action"
        @click="run(action, menu.tab); menu = null"
      >
        {{ caption }}
      </button>
    </div>
  </div>
  <div
    v-for="tab in mounted"
    v-show="tab.id === selected"
    :id="tab.id"
    :key="tab.id"
    data-tab-pane
    :inert="tab.id !== selected"
    @timeupdate.capture="progress(tab, $event.target)"
    @emptied.capture="tab.progress = null"
    @play.capture="mediaEvent"
    @pause.capture="mediaEvent"
    @ended.capture="mediaEvent"
  >
    <TabPane
      :router="tab.router"
      :manual-start="tab.manualStart"
      :active="tab.id === selected"
      @title="titleFor(tab, $event)"
    />
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatSaved } from '../helpers/silence/metrics.js'
import PerformancePanel from './PerformancePanel.vue'
import TabPane from './TabPane.vue'
import { useWorkspace } from './workspace'

const { t } = useI18n()
const { tabs, mounted, selected, label, run, mediaEvent, titleFor } = useWorkspace(t)
const menu = shallowRef(null)
const drag = ref('')
const hover = ref('')
const symbols = { close: '×', add: '+' }
const choices = computed(() => [
  ['refresh', t('Tabs.Reload')],
  ['duplicate', t('Tabs.Duplicate')],
  ['others', t('Tabs.Close Others')],
  ['right', t('Tabs.Close Right')],
  ['reopen', t('Tabs.Reopen')],
  ['close', t('Tabs.Close')]
])

function progress(tab, media) {
  if (!media.matches('video.player')) return
  if (!Number.isFinite(media.duration) || media.duration <= 0) {
    tab.progress = null
    return
  }
  const second = Math.floor(media.currentTime)
  if (second === tab.progress?.second && media.duration === tab.progress.duration) return
  tab.progress = {
    second,
    duration: media.duration,
    label: formatSaved(second) + ' / ' + formatSaved(Math.floor(media.duration)),
    percent: Math.min(100, media.currentTime * 100 / media.duration)
  }
}

const rail = useTemplateRef('rail')
const overflow = ref(false)
const before = ref(0)
const after = ref(0)
let observer

function measure() {
  const strip = rail.value
  if (!strip?.clientWidth) return
  // Include the space occupied by both controls so they disappear as soon as tabs fit.
  const controls = strip.parentElement.querySelectorAll('.tabScroll')
  const gap = parseFloat(getComputedStyle(strip.parentElement).columnGap)
  const available = strip.clientWidth + controls.length * ((controls[0]?.offsetWidth ?? 0) + gap)
  overflow.value = strip.scrollWidth > available
  if (!overflow.value) return

  const bounds = strip.getBoundingClientRect()
  let left = 0
  let right = 0
  for (const item of strip.children) {
    const box = item.getBoundingClientRect()
    if (box.left < bounds.left - 1) left++
    if (box.right > bounds.right + 1) right++
  }
  const rtl = getComputedStyle(strip).direction === 'rtl'
  before.value = rtl ? right : left
  after.value = rtl ? left : right
}

function scrollTabs(direction) {
  const strip = rail.value
  const sign = getComputedStyle(strip).direction === 'rtl' ? -1 : 1
  strip.scrollLeft += sign * direction * Math.max(1, strip.clientWidth * 0.8)
}

watch(overflow, visible => {
  if (visible) rail.value.querySelector('.chosen')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}, { flush: 'post' })
watch(() => tabs.map(tab => tab.id), measure, { flush: 'post' })
onMounted(() => {
  observer = new ResizeObserver(measure)
  observer.observe(rail.value)
})
onBeforeUnmount(() => observer.disconnect())

function wheel(event) {
  if (event.currentTarget.scrollWidth > event.currentTarget.clientWidth && event.deltaY) {
    event.preventDefault()
    event.currentTarget.scrollLeft += getComputedStyle(event.currentTarget).direction === 'rtl' ? -event.deltaY : event.deltaY
  }
}

function showMenu(event, tab) {
  menu.value = { tab, x: Math.min(event.clientX, innerWidth - 230), y: Math.max(0, Math.min(event.clientY, innerHeight - 245)) }
}
function dismiss(event) {
  if (!event.target.closest('.tabMenu')) menu.value = null
}
onMounted(() => document.addEventListener('pointerdown', dismiss, true))
onBeforeUnmount(() => document.removeEventListener('pointerdown', dismiss, true))
</script>

<style scoped src="./Workspace.css" />
