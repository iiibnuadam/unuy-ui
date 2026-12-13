<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { SearchInput } from "@/components/ui/search-input"

const props = withDefaults(defineProps<{
  /** Text before the filters. Empty string hides it. */
  label?: string
  searchPlaceholder?: string
  /** Delay (ms) before `v-model:search` updates while typing. */
  debounce?: number
  /** Hide the search box. */
  hideSearch?: boolean
  class?: HTMLAttributes["class"]
}>(), { label: "Filter", searchPlaceholder: "Cari...", debounce: 300 })

const search = defineModel<string>("search", { default: "" })
</script>

<template>
  <div data-slot="table-toolbar" :class="cn('flex flex-col gap-3 lg:flex-row lg:items-center', props.class)">
    <div class="flex flex-1 flex-wrap items-center gap-2">
      <span v-if="label" class="text-muted-foreground mr-1 text-sm font-medium">{{ label }}</span>
      <slot />
    </div>
    <SearchInput v-if="!hideSearch" v-model="search" :placeholder="searchPlaceholder" :debounce="debounce" class="lg:w-80" />
  </div>
</template>
