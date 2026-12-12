<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  title: string
  description?: string
  icon?: Component
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <div data-slot="page-header" :class="cn('flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between', props.class)">
    <div class="flex items-start gap-3">
      <div v-if="icon" class="bg-accent text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
        <component :is="icon" class="size-5" aria-hidden="true" />
      </div>
      <div class="min-w-0">
        <h1 class="text-foreground text-base font-semibold">{{ title }}</h1>
        <p v-if="description" class="text-muted-foreground text-xs">{{ description }}</p>
      </div>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
