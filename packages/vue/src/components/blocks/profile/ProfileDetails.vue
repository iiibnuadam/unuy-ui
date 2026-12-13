<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { ProfileField } from "./types"
import { cn } from "cn"

const props = withDefaults(defineProps<{
  title: string
  description?: string
  fields: ProfileField[]
  /** 1 or 2 columns from `sm` up. */
  columns?: 1 | 2
  /** Shown for empty values. */
  empty?: string
  class?: HTMLAttributes["class"]
}>(), { columns: 2, empty: "—" })
</script>

<template>
  <section :class="cn('bg-card overflow-hidden rounded-xl border shadow-2xs', props.class)">
    <header class="flex items-start justify-between gap-4 border-b px-5 py-4">
      <div>
        <h3 class="font-semibold">{{ title }}</h3>
        <p v-if="description" class="text-muted-foreground mt-0.5 text-sm">{{ description }}</p>
      </div>
      <slot name="actions" />
    </header>
    <dl :class="cn('grid gap-x-8 gap-y-4 px-5 py-5', columns === 2 && 'sm:grid-cols-2')">
      <div v-for="f in fields" :key="f.label" :class="f.wide && 'sm:col-span-2'">
        <dt class="text-muted-foreground text-xs font-medium">{{ f.label }}</dt>
        <dd class="mt-1 text-sm font-medium break-words">{{ f.value === undefined || f.value === null || f.value === '' ? empty : f.value }}</dd>
      </div>
    </dl>
  </section>
</template>
