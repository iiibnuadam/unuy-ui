<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { Heart, Star } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref, useId } from "vue"

const props = withDefaults(defineProps<{
  max?: number
  /** `star`, `heart`, or any lucide icon component. */
  icon?: "star" | "heart" | Component
  size?: "sm" | "default" | "lg"
  readonly?: boolean
  disabled?: boolean
  /** Clicking the current value again resets to 0. */
  clearable?: boolean
  /** Form field name (native radio inputs). */
  name?: string
  /** Accessible group label. */
  label?: string
  class?: HTMLAttributes["class"]
}>(), { max: 5, icon: "star", size: "default", label: "Rating" })

const model = defineModel<number>({ default: 0 })
const hover = ref(0)
const uid = useId()
const shown = computed(() => hover.value || model.value)
const Icon = computed(() => props.icon === "star" ? Star : props.icon === "heart" ? Heart : props.icon)
const iconSize = { sm: "size-4", default: "size-5", lg: "size-7" }
const interactive = computed(() => !props.readonly && !props.disabled)

function pick(n: number) {
  if (!interactive.value) return
  model.value = props.clearable && model.value === n ? 0 : n
}
</script>

<template>
  <div
    data-slot="rating"
    role="radiogroup"
    :aria-label="label"
    :aria-readonly="readonly || undefined"
    :aria-disabled="disabled || undefined"
    :class="cn('inline-flex items-center gap-0.5', disabled && 'opacity-50', props.class)"
    @mouseleave="hover = 0"
  >
    <label
      v-for="n in max"
      :key="n"
      :class="cn('relative rounded-sm', interactive ? 'cursor-pointer' : 'cursor-default', 'has-[:focus-visible]:ring-ring/50 has-[:focus-visible]:ring-3')"
      @mouseenter="interactive && (hover = n)"
    >
      <input
        type="radio"
        class="sr-only"
        :name="name ?? uid"
        :value="n"
        :checked="model === n"
        :disabled="!interactive"
        :aria-label="`${n} dari ${max}`"
        @click="pick(n)"
      >
      <component
        :is="Icon"
        aria-hidden="true"
        :class="cn(iconSize[size], 'transition-colors', n <= shown ? 'fill-yellow-400 text-yellow-400' : 'fill-muted text-muted-foreground/30')"
      />
    </label>
  </div>
</template>
