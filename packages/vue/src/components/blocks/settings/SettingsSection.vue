<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  title: string
  description?: string
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <section :class="cn('bg-card overflow-hidden rounded-xl border shadow-2xs', props.class)">
    <header class="bg-muted/50 flex items-center justify-between gap-4 border-b px-5 py-3.5">
      <div>
        <h3 class="text-muted-foreground text-sm font-medium">{{ title }}</h3>
        <p v-if="description" class="text-muted-foreground mt-0.5 text-xs">{{ description }}</p>
      </div>
      <slot name="actions" />
    </header>
    <div class="divide-y px-5">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="bg-muted/50 flex justify-end gap-2 border-t px-5 py-3">
      <slot name="footer" />
    </footer>
  </section>
</template>
