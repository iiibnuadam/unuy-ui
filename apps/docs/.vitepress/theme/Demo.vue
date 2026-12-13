<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useSlots } from 'vue'
import { withBase } from 'vitepress'
import { useStories } from './stories'
import { useT } from './i18n'
const t = useT()

const props = defineProps<{
  /** Render a standalone page in an iframe (full-page blocks: real breakpoints per viewport). */
  src?: string
  height?: number
  center?: boolean
  /** Storybook story id, set by the docs build for component examples. */
  story?: string
}>()

const slots = useSlots()
const tab = ref<'preview' | 'code'>('preview')
const VIEWPORTS = [
  { id: 'desktop', label: 'Desktop', width: null, icon: 'M3 4h18v12H3zM8 20h8M12 16v4' },
  { id: 'tablet', label: 'Tablet', width: 768, icon: 'M6 2h12v20H6zM11 18h2' },
  { id: 'mobile', label: 'Mobile', width: 375, icon: 'M8 2h8v20H8zM11 18h2' },
] as const
const viewport = ref<(typeof VIEWPORTS)[number]>(VIEWPORTS[0])
const sb = useStories()
const storyUrl = computed(() => (sb.has(props.story) ? sb.url(props.story!) : null))

// Full-page demos render at the viewport's real width (desktop = 1280px, the xl breakpoint)
// and are scaled down to fit the docs column, so the layout matches a real screen.
const stage = ref<HTMLElement>()
const stageWidth = ref(0)
let ro: ResizeObserver | undefined
onMounted(() => {
  ro = new ResizeObserver(([e]) => (stageWidth.value = e.contentRect.width))
  if (stage.value) ro.observe(stage.value)
})
onBeforeUnmount(() => ro?.disconnect())
const frameWidth = computed(() => viewport.value.width ?? 1280)
const scale = computed(() => (stageWidth.value ? Math.min(1, stageWidth.value / frameWidth.value) : 1))
const frameHeight = computed(() => props.height ?? 640)
</script>

<template>
  <div class="unu-demo-box my-4 overflow-hidden rounded-xl border">
    <div class="unu-demo-bar">
      <div role="tablist" class="unu-demo-tabs">
        <button role="tab" :aria-selected="tab === 'preview'" @click="tab = 'preview'">Preview</button>
        <button v-if="slots.code" role="tab" :aria-selected="tab === 'code'" @click="tab = 'code'">Code</button>
      </div>
      <div v-show="tab === 'preview'" class="unu-demo-tabs" aria-label="Ukuran layar">
        <button v-for="v in VIEWPORTS" :key="v.id" :aria-pressed="viewport.id === v.id" :title="v.width ? `${v.label} (${v.width}px)` : v.label" @click="viewport = v">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="v.icon" /></svg>
          <span class="unu-demo-vp-label">{{ v.label }}</span>
        </button>
      </div>
    </div>
    <div v-show="tab === 'preview'" ref="stage" class="unu-demo-stage">
      <div v-if="src" class="unu-demo vp-raw bg-background mx-auto overflow-hidden" :class="viewport.width && scale === 1 && 'border-x'" :style="{ width: `${frameWidth * scale}px`, height: `${frameHeight}px` }">
        <iframe
          :src="withBase(src)"
          :title="`Pratinjau ${viewport.label}`"
          class="block border-0 origin-top-left"
          :style="{ width: `${frameWidth}px`, height: `${frameHeight / scale}px`, transform: `scale(${scale})` }"
          loading="lazy"
        />
      </div>
      <div v-else class="unu-demo vp-raw bg-background text-foreground mx-auto transition-[max-width] duration-300" :class="viewport.width && 'border-x'" :style="{ maxWidth: viewport.width ? `${viewport.width}px` : '100%' }">
        <div :class="['flex flex-wrap gap-3 p-6', center && 'items-center justify-center']">
          <slot />
        </div>
      </div>
    </div>
    <div v-if="slots.code" v-show="tab === 'code'" class="unu-demo-code">
      <slot name="code" />
    </div>
    <div v-if="storyUrl" class="unu-demo-foot">
      <a :href="storyUrl" target="_blank" rel="noopener">{{ t('Open in Storybook', 'Buka di Storybook') }}</a>
    </div>
  </div>
</template>
