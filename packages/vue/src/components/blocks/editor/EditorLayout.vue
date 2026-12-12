<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { ArrowLeft } from "@lucide/vue"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

/**
 * Full-page editor (Website Builder / CMS): sticky top bar with back + title + actions,
 * the form in the middle, settings in `#aside` (right column) and/or a live `#preview`.
 */
const props = withDefaults(defineProps<{
  title: string
  /** Link for the back arrow; without it the arrow emits `back`. */
  backHref?: string
  backLabel?: string
  /** Small text next to the title, e.g. "Draf tersimpan 10.21". */
  status?: string
  /** Label above the preview panel. */
  previewLabel?: string
  /** Fill the viewport height and scroll each column on its own. */
  fullHeight?: boolean
  class?: HTMLAttributes["class"]
}>(), { backLabel: "Kembali", previewLabel: "Pratinjau", fullHeight: true })

defineEmits<{ back: [] }>()
</script>

<template>
  <div data-slot="editor-layout" :class="cn('bg-background flex flex-col', fullHeight && 'h-dvh', props.class)">
    <header class="bg-card sticky top-0 z-20 flex h-15.5 shrink-0 items-center gap-3 border-b px-4">
      <Button v-if="backHref" as="a" :href="backHref" variant="ghost" size="icon-sm" :aria-label="backLabel"><ArrowLeft /></Button>
      <Button v-else variant="ghost" size="icon-sm" :aria-label="backLabel" @click="$emit('back')"><ArrowLeft /></Button>
      <div class="flex min-w-0 flex-1 items-center gap-3">
        <h1 class="truncate text-sm font-semibold">{{ title }}</h1>
        <span v-if="status" class="text-muted-foreground hidden truncate text-xs sm:inline">{{ status }}</span>
        <slot name="title-extra" />
      </div>
      <div v-if="$slots.actions" class="flex items-center gap-2">
        <slot name="actions" />
      </div>
    </header>

    <div class="flex min-h-0 flex-1 flex-col lg:flex-row">
      <main :class="cn('min-w-0 flex-1 p-4 sm:p-6', fullHeight && 'overflow-y-auto', $slots.preview && 'lg:max-w-xl lg:border-e')">
        <slot />
      </main>
      <section v-if="$slots.preview" :aria-label="previewLabel" :class="cn('bg-muted/50 min-w-0 flex-1 p-4 sm:p-6', fullHeight && 'overflow-y-auto')">
        <p class="text-muted-foreground mb-3 text-xs font-medium uppercase">{{ previewLabel }}</p>
        <div class="bg-card overflow-hidden rounded-xl border shadow-2xs">
          <slot name="preview" />
        </div>
      </section>
      <aside v-if="$slots.aside" :class="cn('bg-card w-full shrink-0 space-y-5 border-t p-4 sm:p-6 lg:w-80 lg:border-t-0 lg:border-s', fullHeight && 'overflow-y-auto')">
        <slot name="aside" />
      </aside>
    </div>
  </div>
</template>
