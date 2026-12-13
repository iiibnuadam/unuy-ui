<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

export type TableStatTone = "default" | "success" | "warning" | "info" | "destructive"

export interface TableStat {
  key: string
  label: string
  value: string | number
  hint?: string
  tone?: TableStatTone
}

const props = defineProps<{
  items: TableStat[]
  /** Tiles become buttons that set `v-model` to their key (click again to clear): use them as quick filters. */
  selectable?: boolean
  class?: HTMLAttributes["class"]
}>()

const active = defineModel<string | undefined>()

const tones: Record<TableStatTone, string> = {
  default: "",
  success: "border-success/40 text-success",
  warning: "border-warning/60 text-warning-foreground",
  info: "border-info/40 text-info",
  destructive: "border-destructive/40 text-destructive",
}
</script>

<template>
  <div data-slot="table-stats" :class="cn('grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6', props.class)">
    <component
      :is="selectable ? 'button' : 'div'"
      v-for="s in items"
      :key="s.key"
      :type="selectable ? 'button' : undefined"
      :aria-pressed="selectable ? active === s.key : undefined"
      :data-active="active === s.key || undefined"
      :class="cn(
        'bg-card rounded-xl border p-3.5 text-left shadow-2xs',
        tones[s.tone ?? 'default'],
        selectable && 'hover:bg-muted/40 focus-visible:ring-ring/50 transition-colors outline-none focus-visible:ring-3 data-[active]:ring-2 data-[active]:ring-current',
      )"
      @click="selectable && (active = active === s.key ? undefined : s.key)"
    >
      <p class="text-sm font-semibold">{{ s.label }}</p>
      <p class="mt-1 text-2xl font-bold tabular-nums">{{ s.value }}</p>
      <p v-if="s.hint" :class="cn('mt-1 text-xs', !s.tone || s.tone === 'default' ? 'text-muted-foreground' : 'opacity-90')">{{ s.hint }}</p>
    </component>
  </div>
</template>
