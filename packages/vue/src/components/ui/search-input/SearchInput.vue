<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Search, X } from "@lucide/vue"
import { cn } from "cn"
import { onBeforeUnmount, ref, watch } from "vue"

const props = withDefaults(defineProps<{
  placeholder?: string
  clearable?: boolean
  disabled?: boolean
  /** Delay (ms) before the model updates while typing. 0 = immediate. */
  debounce?: number
  class?: HTMLAttributes["class"]
}>(), {
  placeholder: "Cari...",
  clearable: true,
})

const model = defineModel<string>({ default: "" })
const text = ref(model.value)
let timer: ReturnType<typeof setTimeout> | undefined
watch(model, (v) => { if (v !== text.value) text.value = v })
watch(text, (v) => {
  clearTimeout(timer)
  if (!props.debounce) model.value = v
  else timer = setTimeout(() => (model.value = v), props.debounce)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div data-slot="search-input" :class="cn('relative w-full sm:w-64', props.class)">
    <input
      v-model="text"
      type="search"
      :disabled="disabled"
      :placeholder="placeholder"
      :aria-label="placeholder"
      class="border-input bg-background placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 h-10 w-full rounded-full border pr-10 pl-4 text-sm outline-none transition-[color,box-shadow] focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 [&::-webkit-search-cancel-button]:hidden"
    >
    <button
      v-if="clearable && text && !disabled"
      type="button"
      aria-label="Hapus pencarian"
      class="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-0.5"
      @click="text = ''"
    >
      <X class="size-3.5" />
    </button>
    <Search v-else class="text-muted-foreground pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2" aria-hidden="true" />
  </div>
</template>
