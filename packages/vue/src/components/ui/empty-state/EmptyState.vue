<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { Inbox, SearchX } from "@lucide/vue"
import { cn } from "cn"
import { computed } from "vue"

const props = withDefaults(defineProps<{
  /** `empty` = there is no data yet. `search` = a search/filter returned nothing. */
  variant?: "empty" | "search"
  title?: string
  description?: string
  icon?: Component
  /** Optional illustration URL; replaces the icon. */
  image?: string
  class?: HTMLAttributes["class"]
}>(), { variant: "empty" })

const defaults = {
  empty: { title: "Belum Ada Data", description: "Data yang ditambahkan akan muncul di sini.", icon: Inbox },
  search: { title: "Pencarian Tidak Ditemukan", description: "Coba kata kunci lain atau ubah filter.", icon: SearchX },
}
const d = computed(() => defaults[props.variant])
</script>

<template>
  <div
    data-slot="empty-state"
    :data-variant="variant"
    :class="cn('bg-card flex w-full flex-col items-center justify-center gap-3 rounded-xl border p-12 text-center', props.class)"
  >
    <img v-if="image" :src="image" alt="" class="w-56 max-w-full">
    <div v-else class="bg-muted text-muted-foreground flex size-14 items-center justify-center rounded-full">
      <component :is="icon ?? d.icon" class="size-6" aria-hidden="true" />
    </div>
    <div class="space-y-1">
      <p class="text-foreground text-base font-semibold">{{ title ?? d.title }}</p>
      <p class="text-muted-foreground max-w-sm text-sm">{{ description ?? d.description }}</p>
    </div>
    <div v-if="$slots.default" class="mt-2 flex flex-wrap justify-center gap-2">
      <slot />
    </div>
  </div>
</template>
