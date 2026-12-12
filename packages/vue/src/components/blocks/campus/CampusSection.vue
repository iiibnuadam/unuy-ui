<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = withDefaults(defineProps<{
  id?: string
  title?: string
  description?: string
  /** `light` white · `muted` gray-50 · `cream` · `dark` ink (#191718) · `landing` deep green */
  tone?: "light" | "muted" | "cream" | "dark" | "landing"
  /** Use the Philosopher display font for the title. */
  display?: boolean
  class?: HTMLAttributes["class"]
}>(), { tone: "light" })

const tones = {
  light: "bg-white text-ink",
  muted: "bg-gray-50 text-ink",
  cream: "bg-cream text-ink",
  dark: "bg-ink text-zinc-50",
  landing: "bg-landing text-zinc-50",
}
</script>

<template>
  <section :id="id" :data-tone="tone" :class="cn('w-full scroll-mt-20 px-6 py-16 lg:py-24', tones[tone], props.class)">
    <div class="container mx-auto">
      <div v-if="title || $slots.heading" class="mx-auto mb-12 max-w-3xl text-center">
        <slot name="heading">
          <h2 :class="cn('text-3xl font-bold text-balance', display && 'font-display text-4xl')">{{ title }}</h2>
          <p v-if="description" :class="cn('mt-4 text-base text-pretty', tone === 'dark' || tone === 'landing' ? 'text-white/80' : 'text-ink/80')">{{ description }}</p>
        </slot>
      </div>
      <slot />
    </div>
  </section>
</template>
