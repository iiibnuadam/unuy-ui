<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Check, ChevronRight, X } from "@lucide/vue"
import { cn } from "cn"
import { computed } from "vue"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export interface OnboardingStep {
  id: string
  title: string
  description?: string
  done?: boolean
  /** Button label for an open step, e.g. "Lengkapi". */
  action?: string
}

const props = withDefaults(defineProps<{
  steps: OnboardingStep[]
  title?: string
  description?: string
  /** Show a close button (emits `dismiss`). */
  dismissible?: boolean
  class?: HTMLAttributes["class"]
}>(), { title: "Mulai di sini" })

const emit = defineEmits<{ action: [step: OnboardingStep], dismiss: [] }>()
const done = computed(() => props.steps.filter(s => s.done).length)
const next = computed(() => props.steps.find(s => !s.done)?.id)
</script>

<template>
  <section :class="cn('bg-card relative overflow-hidden rounded-xl border shadow-2xs', props.class)">
    <header class="space-y-3 border-b px-5 py-4">
      <div class="flex items-start justify-between gap-4 pe-6">
        <div>
          <h3 class="font-semibold">{{ title }}</h3>
          <p v-if="description" class="text-muted-foreground mt-0.5 text-sm">{{ description }}</p>
        </div>
        <span class="text-muted-foreground shrink-0 text-sm tabular-nums">{{ done }} / {{ steps.length }} selesai</span>
      </div>
      <Progress :model-value="steps.length ? (done / steps.length) * 100 : 0" class="h-2" :aria-label="`${done} dari ${steps.length} langkah selesai`" />
      <button v-if="dismissible" type="button" class="text-muted-foreground hover:text-foreground absolute top-3.5 right-3.5 rounded-md p-1" aria-label="Tutup" @click="emit('dismiss')">
        <X class="size-4" />
      </button>
    </header>
    <ol class="divide-y">
      <li v-for="(s, i) in steps" :key="s.id" :class="cn('flex items-center gap-4 px-5 py-3.5', s.id === next && 'bg-primary/5')">
        <span
          :class="cn('flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                     s.done ? 'bg-primary border-primary text-primary-foreground' : s.id === next ? 'border-primary text-primary' : 'text-muted-foreground')"
        >
          <Check v-if="s.done" class="size-4" aria-hidden="true" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <div class="min-w-0 flex-1">
          <p :class="cn('text-sm font-medium', s.done && 'text-muted-foreground line-through')">{{ s.title }}</p>
          <p v-if="s.description && !s.done" class="text-muted-foreground mt-0.5 text-xs">{{ s.description }}</p>
        </div>
        <Button v-if="!s.done && s.action" :variant="s.id === next ? 'default' : 'outline'" size="sm" @click="emit('action', s)">
          {{ s.action }}<ChevronRight />
        </Button>
      </li>
    </ol>
    <footer v-if="$slots.footer" class="bg-muted/50 border-t px-5 py-3 text-sm">
      <slot name="footer" />
    </footer>
  </section>
</template>
