<script setup lang="ts">
import type { CampusTile } from "./types"
import { cn } from "cn"

withDefaults(defineProps<{
  items: CampusTile[]
  columns?: 2 | 3 | 4
  /** Tiles on a dark section. */
  dark?: boolean
}>(), { columns: 3 })

const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }
</script>

<template>
  <div :class="cn('grid grid-cols-1 gap-4', cols[columns])">
    <div
      v-for="(item, i) in items"
      :key="item.title"
      :class="cn(
        'flex flex-col items-start border p-8',
        dark ? 'border-white/10 bg-white/5' : 'border-slate-300 bg-slate-50',
        i === 0 && 'rounded-tl-[48px]',
        i === items.length - 1 && 'rounded-br-[48px]',
      )"
    >
      <component :is="item.icon" v-if="item.icon" class="text-gold mb-8 size-14" stroke-width="1.5" aria-hidden="true" />
      <h3 class="mb-3 text-lg font-bold">{{ item.title }}</h3>
      <p :class="cn('text-sm', dark ? 'text-white/75' : 'text-ink/75')">{{ item.description }}</p>
    </div>
  </div>
</template>
