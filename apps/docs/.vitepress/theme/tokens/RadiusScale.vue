<script setup lang="ts">
import { computed } from 'vue'
import { light, themeInline } from './tokens'

const base = computed(() => Number.parseFloat(light.radius) * 16)
const steps = computed(() => ['sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'].map((s) => {
  const f = themeInline[`radius-${s}`]?.match(/\*\s*([\d.]+)/)?.[1]
  return { s, px: +(base.value * (f ? +f : 1)).toFixed(1), expr: themeInline[`radius-${s}`] }
}))
</script>

<template>
  <div class="tk-radius">
    <div v-for="r in steps" :key="r.s" class="tk-rbox">
      <span class="tk-rshape" :style="{ borderRadius: `${r.px}px` }" />
      <code>rounded-{{ r.s }}</code>
      <span class="tk-val">{{ r.px }}px</span>
    </div>
  </div>
</template>
