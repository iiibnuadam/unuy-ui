<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { ScheduleEvent, ScheduleTone } from "./types"
import { MapPin } from "@lucide/vue"
import { cn } from "cn"
import { computed } from "vue"

const props = withDefaults(defineProps<{
  events: ScheduleEvent[]
  days?: string[]
  /** First and last hour on the grid. */
  startHour?: number
  endHour?: number
  /** Pixels per hour on the desktop grid. */
  hourHeight?: number
  emptyText?: string
  class?: HTMLAttributes["class"]
}>(), {
  days: () => ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
  startHour: 7,
  endHour: 17,
  hourHeight: 56,
  emptyText: "Tidak ada jadwal.",
})

const emit = defineEmits<{ select: [event: ScheduleEvent] }>()

const minutes = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0) }
const hours = computed(() => Array.from({ length: props.endHour - props.startHour }, (_, i) => props.startHour + i))
const height = computed(() => (props.endHour - props.startHour) * props.hourHeight)
const place = (e: ScheduleEvent) => {
  const top = (minutes(e.start) - props.startHour * 60) / 60 * props.hourHeight
  return { top: `${top}px`, height: `${Math.max((minutes(e.end) - minutes(e.start)) / 60 * props.hourHeight - 2, 22)}px` }
}
const byDay = computed(() => props.days.map((label, day) => ({
  label,
  events: props.events.filter(e => e.day === day).sort((a, b) => minutes(a.start) - minutes(b.start)),
})))

const tones: Record<ScheduleTone, string> = {
  default: "border-l-primary bg-primary/10 text-foreground",
  success: "border-l-unu-600 bg-unu-100 text-unu-900 dark:bg-success/15 dark:text-success",
  warning: "border-l-yellow-500 bg-yellow-100 text-yellow-900 dark:bg-warning/20 dark:text-warning",
  info: "border-l-blue-500 bg-blue-100 text-blue-900 dark:bg-info/15 dark:text-info",
  destructive: "border-l-destructive bg-destructive/10 text-destructive",
}
</script>

<template>
  <div :class="cn('bg-card overflow-hidden rounded-xl border shadow-2xs', props.class)">
    <!-- md and up: time grid -->
    <div class="hidden overflow-x-auto md:block">
      <div class="grid min-w-[720px]" :style="{ gridTemplateColumns: `56px repeat(${days.length}, minmax(0, 1fr))` }">
        <div class="bg-muted/50 border-b" />
        <div v-for="d in days" :key="d" class="bg-muted/50 border-b border-l px-3 py-2.5 text-sm font-semibold">{{ d }}</div>
        <div class="relative" :style="{ height: `${height}px` }">
          <span v-for="(h, i) in hours" :key="h" class="text-muted-foreground absolute right-2 -translate-y-1/2 text-[11px] tabular-nums" :style="{ top: `${i * hourHeight}px` }" :class="i === 0 && 'translate-y-0.5'">{{ String(h).padStart(2, '0') }}:00</span>
        </div>
        <div
          v-for="(col, day) in byDay"
          :key="col.label"
          class="relative border-l"
          :style="{ height: `${height}px`, backgroundImage: `repeating-linear-gradient(to bottom, var(--color-border) 0 1px, transparent 1px ${hourHeight}px)` }"
        >
          <button
            v-for="e in col.events"
            :key="e.id"
            type="button"
            :class="cn('absolute inset-x-1 overflow-hidden rounded-md border-l-4 px-2 py-1 text-left text-xs transition-shadow hover:shadow-md', tones[e.tone ?? 'default'])"
            :style="place(e)"
            :aria-label="`${col.label} ${e.start}–${e.end}: ${e.title}`"
            @click="emit('select', e)"
          >
            <span class="block truncate font-semibold">{{ e.title }}</span>
            <span class="block truncate opacity-80">{{ e.start }}–{{ e.end }}<template v-if="e.room"> · {{ e.room }}</template></span>
            <span v-if="e.subtitle" class="block truncate opacity-80">{{ e.subtitle }}</span>
          </button>
          <span v-if="!day" class="sr-only">{{ col.label }}</span>
        </div>
      </div>
    </div>
    <!-- small screens: agenda list -->
    <div class="divide-y md:hidden">
      <template v-for="col in byDay" :key="col.label">
        <section v-if="col.events.length" class="px-4 py-3">
          <h4 class="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">{{ col.label }}</h4>
          <ul class="space-y-2">
            <li v-for="e in col.events" :key="e.id">
              <button type="button" :class="cn('w-full rounded-md border-l-4 px-3 py-2 text-left text-sm', tones[e.tone ?? 'default'])" @click="emit('select', e)">
                <span class="flex items-baseline justify-between gap-2">
                  <span class="font-semibold">{{ e.title }}</span>
                  <span class="shrink-0 text-xs tabular-nums opacity-80">{{ e.start }}–{{ e.end }}</span>
                </span>
                <span v-if="e.subtitle || e.room" class="mt-0.5 flex items-center gap-1 text-xs opacity-80">
                  <template v-if="e.subtitle">{{ e.subtitle }}</template>
                  <template v-if="e.room"><MapPin class="ml-1 size-3" aria-hidden="true" />{{ e.room }}</template>
                </span>
              </button>
            </li>
          </ul>
        </section>
      </template>
      <p v-if="!events.length" class="text-muted-foreground px-4 py-10 text-center text-sm">{{ emptyText }}</p>
    </div>
  </div>
</template>
