<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { cn } from "cn"
import { computed } from "vue"

export interface TimelineItem {
  id?: string | number
  title: string
  description?: string
  /** Shown in a left column (e.g. "12:05"). Turns on the time layout. */
  time?: string
  /** Group heading (e.g. "1 Agu 2026"); consecutive items with the same date share one heading. */
  date?: string
  icon?: Component
  /** Single letter or short text inside the marker, when there is no icon. */
  marker?: string
  user?: { name: string, avatar?: string }
  tone?: "default" | "primary" | "success" | "warning" | "destructive"
}

const props = defineProps<{
  items: TimelineItem[]
  class?: HTMLAttributes["class"]
}>()

const withTime = computed(() => props.items.some(i => i.time))
const tones = {
  default: "bg-muted-foreground/40",
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
}
const initials = (n: string) => n.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase()
</script>

<template>
  <ol data-slot="timeline" :class="cn('text-sm', props.class)">
    <li v-for="(item, i) in items" :key="item.id ?? i">
      <p v-if="item.date && item.date !== items[i - 1]?.date" class="text-muted-foreground my-2 text-xs font-medium uppercase" :class="withTime && 'ms-20'">
        {{ item.date }}
      </p>
      <div class="flex gap-x-3">
        <p v-if="withTime" class="text-muted-foreground w-17 shrink-0 pt-0.5 text-end text-xs">{{ item.time }}</p>
        <div class="relative after:absolute after:start-3.5 after:top-7 after:bottom-0 after:w-px after:-translate-x-[0.5px] after:bg-border" :class="i === items.length - 1 && 'after:hidden'">
          <div class="relative z-10 flex size-7 items-center justify-center">
            <slot name="marker" :item="item">
              <component :is="item.icon" v-if="item.icon" class="text-muted-foreground size-4" aria-hidden="true" />
              <span v-else-if="item.marker" class="bg-card text-muted-foreground flex size-6.5 items-center justify-center rounded-full border text-xs font-semibold">{{ item.marker }}</span>
              <span v-else :class="cn('size-2 rounded-full', tones[item.tone ?? 'default'])" />
            </slot>
          </div>
        </div>
        <div class="grow pt-0.5 pb-7">
          <slot name="item" :item="item">
            <p class="text-foreground font-semibold">{{ item.title }}</p>
            <p v-if="item.description" class="text-muted-foreground mt-1">{{ item.description }}</p>
            <p v-if="item.user" class="mt-1.5 flex items-center gap-2 text-xs">
              <img v-if="item.user.avatar" :src="item.user.avatar" alt="" class="size-5 rounded-full object-cover">
              <span v-else class="bg-muted flex size-5 items-center justify-center rounded-full text-[9px] font-semibold">{{ initials(item.user.name) }}</span>
              {{ item.user.name }}
            </p>
          </slot>
        </div>
      </div>
    </li>
    <li v-if="$slots.footer" :class="withTime ? 'ms-20' : 'ms-1'"><slot name="footer" /></li>
  </ol>
</template>
