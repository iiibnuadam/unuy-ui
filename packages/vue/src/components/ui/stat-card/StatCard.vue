<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { TrendingDown, TrendingUp } from "@lucide/vue"
import { cn } from "cn"
import { Skeleton } from "@/components/ui/skeleton"

const props = defineProps<{
  label: string
  value: string | number
  icon?: Component
  /** Percent change, e.g. 12.5 or -3. Positive = up (green), negative = down (red). */
  change?: number
  hint?: string
  /** Show a skeleton instead of the value. */
  loading?: boolean
  /** Makes the whole card a link. */
  href?: string
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <component :is="href ? 'a' : 'div'" :href="href" data-slot="stat-card" :class="cn(href && 'hover:border-primary/40 transition-colors focus-visible:ring-ring/50 outline-none focus-visible:ring-3', 'bg-card text-card-foreground flex flex-col gap-3 rounded-xl border p-5 shadow-2xs', props.class)">
    <div class="flex items-center justify-between gap-2">
      <p class="text-muted-foreground text-sm">{{ label }}</p>
      <div v-if="icon" class="bg-accent text-primary flex size-8 items-center justify-center rounded-lg">
        <component :is="icon" class="size-4" aria-hidden="true" />
      </div>
    </div>
    <Skeleton v-if="loading" class="h-8 w-24" />
    <p v-else class="text-2xl font-semibold tabular-nums">{{ value }}</p>
    <p v-if="change !== undefined || hint" class="text-muted-foreground flex items-center gap-1 text-xs">
      <span
        v-if="change !== undefined"
        :class="cn('inline-flex items-center gap-0.5 font-medium', change >= 0 ? 'text-success' : 'text-destructive')"
      >
        <component :is="change >= 0 ? TrendingUp : TrendingDown" class="size-3.5" aria-hidden="true" />
        {{ change > 0 ? "+" : "" }}{{ change }}%
      </span>
      {{ hint }}
    </p>
    <slot />
  </component>
</template>
