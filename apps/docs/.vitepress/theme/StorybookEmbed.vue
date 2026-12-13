<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { useStories } from './stories'
import { useT } from './i18n'
const t = useT()

/** canvas: only the rendered story (auto height); otherwise the Storybook UI with the Controls panel. */
const props = defineProps<{ story: string, height?: number, canvas?: boolean }>()
const sb = useStories()
const src = computed(() => props.canvas
  ? withBase(`/storybook/iframe.html?id=${props.story}&viewMode=story`)
  : sb.url(props.story, '&nav=false&panel=bottom&shortcuts=false'))
const auto = ref<number>()

// Same origin, so the canvas height can follow its content.
function fit(e: Event) {
  if (!props.canvas) return
  const doc = (e.target as HTMLIFrameElement).contentDocument
  if (!doc) return
  const measure = () => {
    const root = doc.querySelector('#storybook-root') as HTMLElement | null
    if (root) auto.value = root.scrollHeight + 32
  }
  new ResizeObserver(measure).observe(doc.body)
  measure()
}
</script>

<template>
  <div v-if="sb.has(story)" class="my-4 overflow-hidden rounded-xl border">
    <iframe :src="src" :style="{ height: `${canvas ? (auto ?? 240) : (height ?? 760)}px` }" class="block w-full border-0 bg-white" loading="lazy" :title="canvas ? t('All variants', 'Semua varian') : 'Storybook playground'" @load="fit" />
    <div class="unu-demo-foot"><a :href="sb.url(story)" target="_blank" rel="noopener">{{ t('Open in Storybook', 'Buka di Storybook') }}</a></div>
  </div>
  <p v-else class="text-sm opacity-70">Muncul setelah Storybook dibangun: <code>pnpm --filter storybook build</code>.</p>
</template>
