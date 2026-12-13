<script setup lang="ts">
// One row of swatches: a numbered scale (unu-50 … unu-950) or a list of named tokens.
import { onMounted, ref } from 'vue'
import { contrast, hex, light, resolve, rgb } from './tokens'
import { useT } from '../i18n'
const t = useT()

const props = defineProps<{ tokens: { name: string, note?: string }[], compact?: boolean }>()
const info = ref<Record<string, { hex: string, onWhite: number, onBlack: number }>>({})
const copied = ref('')

onMounted(() => {
  for (const t of props.tokens) {
    const c = rgb(resolve(light, t.name))
    info.value[t.name] = { hex: hex(c), onWhite: contrast(c, [255, 255, 255]), onBlack: contrast(c, [0, 0, 0]) }
  }
})
async function copy(name: string) {
  await navigator.clipboard?.writeText(`var(--${name})`)
  copied.value = name
  setTimeout(() => (copied.value = ''), 1200)
}
</script>

<template>
  <div class="tk-scale" :class="compact && 'tk-compact'">
    <button v-for="t in tokens" :key="t.name" type="button" class="tk-chip" :title="`Salin var(--${t.name})`" @click="copy(t.name)">
      <span class="tk-sw" :style="{ background: `var(--${t.name})` }">
        <span v-if="info[t.name]" class="tk-aa" :style="{ color: info[t.name].onWhite >= info[t.name].onBlack ? '#fff' : '#000' }">
          Aa {{ Math.max(info[t.name].onWhite, info[t.name].onBlack).toFixed(1) }}
        </span>
      </span>
      <span class="tk-name">{{ copied === t.name ? t('Copied', 'Tersalin') : t.name.replace(/^unu-/, '') }}</span>
      <span class="tk-val">{{ info[t.name]?.hex ?? resolve(light, t.name) }}</span>
      <span v-if="t.note" class="tk-note">{{ t.note }}</span>
    </button>
  </div>
</template>
