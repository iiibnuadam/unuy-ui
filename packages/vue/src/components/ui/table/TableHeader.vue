<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <thead
    data-slot="table-header"
    :class="cn('bg-[color-mix(in_oklch,var(--color-muted)_50%,var(--color-card))] [&_tr]:border-b', props.class)"
  >
    <slot />
  </thead>
</template>
