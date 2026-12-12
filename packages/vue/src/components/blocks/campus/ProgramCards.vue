<script setup lang="ts">
import type { CampusProgram } from "./types"
import { CircleCheck } from "@lucide/vue"
import { cn } from "cn"

withDefaults(defineProps<{
  items: CampusProgram[]
  columns?: 2 | 3 | 4
  requirementsLabel?: string
}>(), { columns: 4, requirementsLabel: "Syarat:" })

const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 xl:grid-cols-3", 4: "md:grid-cols-2 xl:grid-cols-4" }
</script>

<template>
  <div :class="cn('grid grid-cols-1 gap-6', cols[columns])">
    <component
      :is="item.href ? 'a' : 'div'"
      v-for="item in items"
      :key="item.title"
      :href="item.href"
      class="text-ink relative flex h-full flex-col rounded-br-3xl border bg-white px-6 pt-16 pb-6 transition-shadow hover:shadow-lg"
    >
      <span v-if="item.badge" class="bg-unu-600 absolute top-0 right-0 rounded-bl-2xl px-3 pt-2 pb-3 text-xs font-bold text-white">{{ item.badge }}</span>
      <h3 class="mb-2 text-lg font-bold">{{ item.title }}</h3>
      <p v-if="item.subtitle" class="bg-gold/15 text-gold-dark mb-4 w-fit rounded-full px-2 text-[11px] font-medium">{{ item.subtitle }}</p>
      <ul class="mb-6 space-y-1.5 text-sm">
        <li v-for="b in item.benefits" :key="b" class="flex gap-2">
          <CircleCheck class="text-gold mt-0.5 size-4 shrink-0" aria-hidden="true" />{{ b }}
        </li>
      </ul>
      <div v-if="item.requirements?.length" class="bg-cream border-straw mt-auto border p-4 text-xs">
        <p class="mb-1 font-bold">{{ requirementsLabel }}</p>
        <p>{{ item.requirements.join(", ") }}</p>
      </div>
    </component>
  </div>
</template>
