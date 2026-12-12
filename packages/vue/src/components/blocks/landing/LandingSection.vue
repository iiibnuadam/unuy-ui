<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  /** Muted background band. */
  muted?: boolean
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <section :id="id" :class="cn('px-4 py-16 sm:py-24', muted && 'bg-muted/50', props.class)">
    <div class="mx-auto max-w-6xl">
      <div v-if="title || eyebrow" class="mx-auto mb-12 max-w-2xl text-center">
        <p v-if="eyebrow" class="text-primary mb-2 text-sm font-semibold">{{ eyebrow }}</p>
        <h2 v-if="title" class="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{{ title }}</h2>
        <p v-if="description" class="text-muted-foreground mt-4 text-base text-pretty">{{ description }}</p>
      </div>
      <slot />
    </div>
  </section>
</template>
