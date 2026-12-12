<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { ArrowLeft } from "@lucide/vue"
import { cn } from "cn"

const props = defineProps<{
  title: string
  subtitle?: string
  /** Shows a back button; emits `back`. */
  back?: boolean
  class?: HTMLAttributes["class"]
}>()

defineEmits<{ back: [] }>()
</script>

<template>
  <div
    data-slot="header-detail"
    :class="cn('from-unu-800 to-unu-600 relative overflow-hidden rounded-2xl bg-gradient-to-r p-6 text-white', props.class)"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div class="flex items-start gap-3">
        <button
          v-if="back"
          type="button"
          aria-label="Kembali"
          class="mt-0.5 rounded-lg bg-white/15 p-1.5 transition-colors hover:bg-white/25"
          @click="$emit('back')"
        >
          <ArrowLeft class="size-4" />
        </button>
        <div class="space-y-2">
          <div v-if="$slots.badges" class="flex flex-wrap gap-2">
            <slot name="badges" />
          </div>
          <h1 class="text-xl font-semibold">{{ title }}</h1>
          <p v-if="subtitle" class="text-sm text-white/80">{{ subtitle }}</p>
          <slot />
        </div>
      </div>
      <div v-if="$slots.actions" class="flex flex-wrap gap-2">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>
