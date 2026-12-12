<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Search, X } from "@lucide/vue"
import { cn } from "cn"

const props = withDefaults(defineProps<{
  placeholder?: string
  clearable?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  placeholder: "Cari...",
  clearable: true,
})

const model = defineModel<string>({ default: "" })
</script>

<template>
  <div data-slot="search-input" :class="cn('relative w-full sm:w-64', props.class)">
    <Search class="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" aria-hidden="true" />
    <input
      v-model="model"
      type="search"
      :placeholder="placeholder"
      :aria-label="placeholder"
      class="border-input bg-background placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-full border pr-8 pl-9 text-sm shadow-xs outline-none transition-[color,box-shadow] focus-visible:ring-3 [&::-webkit-search-cancel-button]:hidden"
    >
    <button
      v-if="clearable && model"
      type="button"
      aria-label="Hapus pencarian"
      class="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5"
      @click="model = ''"
    >
      <X class="size-3.5" />
    </button>
  </div>
</template>
