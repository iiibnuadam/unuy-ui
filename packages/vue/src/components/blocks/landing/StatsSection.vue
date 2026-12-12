<script setup lang="ts">
import type { LandingStat } from "./types"
import LandingSection from "./LandingSection.vue"

defineProps<{ id?: string, title?: string, description?: string, stats: LandingStat[] }>()
</script>

<template>
  <LandingSection :id="id" :title="title" :description="description" muted>
    <dl class="grid grid-cols-2 gap-8 lg:grid-cols-4">
      <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse gap-1 text-center">
        <dt class="text-muted-foreground text-sm">{{ s.label }}</dt>
        <dd class="text-primary text-4xl font-semibold tabular-nums">{{ s.value }}</dd>
      </div>
    </dl>
  </LandingSection>
</template>
