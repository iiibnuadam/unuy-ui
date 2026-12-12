<script setup lang="ts">
import type { Component } from "vue"
import { ChevronRight } from "@lucide/vue"
import AuthHeading from "./AuthHeading.vue"

export interface ModuleOption {
  id: string
  name: string
  description?: string
  icon?: Component
  /** e.g. roles available in this module. */
  meta?: string
}

withDefaults(defineProps<{
  modules: ModuleOption[]
  title?: string
  description?: string
}>(), { title: "Pilih modul", description: "Anda memiliki akses ke beberapa modul." })

defineEmits<{ select: [module: ModuleOption] }>()
</script>

<template>
  <div class="space-y-6">
    <AuthHeading :title="title" :description="description" />
    <ul class="space-y-2">
      <li v-for="m in modules" :key="m.id">
        <button
          type="button"
          class="bg-card hover:border-primary hover:bg-accent/40 focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-colors outline-none focus-visible:ring-3"
          @click="$emit('select', m)"
        >
          <span v-if="m.icon" class="bg-accent text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
            <component :is="m.icon" class="size-5" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold">{{ m.name }}</span>
            <span v-if="m.description" class="text-muted-foreground block text-xs">{{ m.description }}</span>
            <span v-if="m.meta" class="text-primary block text-xs">{{ m.meta }}</span>
          </span>
          <ChevronRight class="text-muted-foreground size-4" />
        </button>
      </li>
    </ul>
  </div>
</template>
