<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { AlertVariants } from "."
import { X } from "@lucide/vue"
import { cn } from "cn"
import { alertVariants } from "."

const props = defineProps<{
  class?: HTMLAttributes["class"]
  variant?: AlertVariants["variant"]
  appearance?: AlertVariants["appearance"]
  shape?: AlertVariants["shape"]
  /** Show a close button; hides the alert and emits `dismiss`. */
  dismissible?: boolean
  dismissLabel?: string
}>()

const emit = defineEmits<{ dismiss: [] }>()
/** Visible. Use `v-model:open` to control it. */
const open = defineModel<boolean>("open", { default: true })

function dismiss() {
  open.value = false
  emit("dismiss")
}
</script>

<template>
  <div
    v-if="open"
    data-slot="alert"
    :class="cn(alertVariants({ variant, appearance, shape }), dismissible && 'pe-10', props.class)"
    role="alert"
  >
    <slot />
    <div v-if="$slots.actions" class="col-start-2 mt-2 flex flex-wrap items-center gap-3 text-sm font-semibold">
      <slot name="actions" />
    </div>
    <button
      v-if="dismissible"
      type="button"
      :aria-label="dismissLabel ?? 'Tutup'"
      class="focus-visible:ring-ring/50 absolute end-2.5 top-2.5 rounded-md p-1 opacity-70 outline-none hover:opacity-100 focus-visible:ring-3"
      @click="dismiss"
    >
      <X class="size-4" />
    </button>
  </div>
</template>
