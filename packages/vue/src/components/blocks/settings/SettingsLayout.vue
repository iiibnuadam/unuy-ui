<script setup lang="ts">
import { ChevronRight } from "@lucide/vue"
import { cn } from "cn"

defineProps<{
  /** Left-hand section list. */
  sections: { id: string, label: string }[]
}>()

/** Id of the open section. */
const active = defineModel<string>({ required: true })
</script>

<template>
  <div class="grid items-start gap-6 lg:grid-cols-[300px_1fr]">
    <nav aria-label="Bagian pengaturan" class="bg-card overflow-hidden rounded-xl border shadow-2xs">
      <ul class="divide-y">
        <li v-for="s in sections" :key="s.id">
          <button
            type="button"
            :aria-current="active === s.id ? 'page' : undefined"
            :class="cn(
              'flex w-full items-center justify-end gap-3 px-5 py-4 text-right text-sm font-semibold transition-colors',
              active === s.id ? 'bg-primary/5 text-foreground' : 'text-foreground/80 hover:bg-muted/60',
            )"
            @click="active = s.id"
          >
            {{ s.label }}
            <ChevronRight class="text-muted-foreground size-4 shrink-0" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </nav>
    <div class="min-w-0 space-y-6">
      <slot :active="active" />
    </div>
  </div>
</template>
