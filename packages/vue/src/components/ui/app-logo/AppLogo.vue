<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = withDefaults(defineProps<{
  /** Application name, e.g. "SIAKAD" or "Outcome Based Assessment". */
  name: string
  /** Second line, e.g. the institution. */
  subtitle?: string
  /** Logo URL. */
  src?: string
  /** Hide text (collapsed sidebar). */
  iconOnly?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  subtitle: "Universitas Nahdlatul Ulama Yogyakarta",
  src: "https://siakad.digitalunuy.id/_nuxt/logo-unu.C3zdkWrt.svg",
})
</script>

<template>
  <div data-slot="app-logo" :class="cn('flex min-w-0 items-center gap-2', props.class)">
    <img :src="src" :alt="name" class="size-9 shrink-0 object-contain">
    <div v-if="!iconOnly" class="min-w-0 leading-tight">
      <p class="text-foreground truncate text-sm font-semibold">{{ name }}</p>
      <p v-if="subtitle" class="text-muted-foreground truncate text-xs">{{ subtitle }}</p>
    </div>
  </div>
</template>
