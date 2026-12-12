<script setup lang="ts">
import { withBase } from "vitepress"
defineProps<{ /** Render a standalone page in an iframe (for full-page blocks). */ src?: string, height?: number, center?: boolean }>()
</script>

<template>
  <div class="unu-demo vp-raw bg-background text-foreground my-4 overflow-hidden rounded-xl border">
    <iframe v-if="src" :src="withBase(src)" :style="{ height: `${height ?? 640}px` }" class="block w-full border-0" loading="lazy" />
    <div v-else :class="['flex flex-wrap gap-3 p-6', center && 'items-center justify-center']">
      <slot />
    </div>
  </div>
</template>
