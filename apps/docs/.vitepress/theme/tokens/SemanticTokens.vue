<script setup lang="ts">
// Semantic tokens: background + its foreground, rendered with the real light and dark values.
import { onMounted, ref } from 'vue'
import { alias, contrast, dark, grade, hex, light, resolve, rgb } from './tokens'

interface Row { bg: string, fg?: string, use: string, utility?: string }
const props = defineProps<{ rows: Row[] }>()
const modes = [{ id: 'light', label: 'Light', map: light }, { id: 'dark', label: 'Dark', map: dark }] as const
const stats = ref<Record<string, { hex: string, ratio?: number }>>({})

onMounted(() => {
  for (const r of props.rows) {
    for (const m of modes) {
      const surface = rgb(resolve(m.map, 'background'))
      const bg = rgb(resolve(m.map, r.bg), hex(surface))
      const fg = r.fg ? rgb(resolve(m.map, r.fg), hex(bg)) : undefined
      stats.value[`${m.id}:${r.bg}`] = { hex: hex(bg), ratio: fg ? contrast(bg, fg) : undefined }
    }
  }
})
</script>

<template>
  <div class="tk-table">
    <div class="tk-head"><span>Token</span><span>Light</span><span>Dark</span></div>
    <div v-for="r in rows" :key="r.bg" class="tk-row">
      <div class="tk-meta">
        <code>--{{ r.bg }}</code>
        <span v-if="r.fg" class="tk-fg">+ <code>--{{ r.fg }}</code></span>
        <span class="tk-use">{{ r.use }}</span>
        <span class="tk-util"><code>{{ r.utility ?? `bg-${r.bg}` }}</code></span>
      </div>
      <div v-for="m in modes" :key="m.id" class="tk-cell">
        <span
          class="tk-swatch"
          :style="{ background: resolve(m.map, r.bg), color: r.fg ? resolve(m.map, r.fg) : undefined, boxShadow: `inset 0 0 0 1px ${resolve(m.map, 'border')}`, outline: m.id === 'dark' ? `6px solid ${resolve(dark, 'background')}` : undefined }"
        >{{ r.fg ? 'Aa' : '' }}</span>
        <span class="tk-cellinfo">
          <span class="tk-val">{{ stats[`${m.id}:${r.bg}`]?.hex ?? '' }}<template v-if="alias(m.map, r.bg)"> · {{ alias(m.map, r.bg) }}</template></span>
          <span v-if="stats[`${m.id}:${r.bg}`]?.ratio" class="tk-grade" :data-grade="grade(stats[`${m.id}:${r.bg}`]!.ratio!)">
            {{ stats[`${m.id}:${r.bg}`]!.ratio!.toFixed(1) }} · {{ grade(stats[`${m.id}:${r.bg}`]!.ratio!) }}
          </span>
        </span>
      </div>
    </div>
  </div>
</template>
