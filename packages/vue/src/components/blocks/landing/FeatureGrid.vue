<script setup lang="ts">
import type { LandingFeature } from "./types"
import LandingSection from "./LandingSection.vue"

defineProps<{
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  features: LandingFeature[]
}>()
</script>

<template>
  <LandingSection :id="id" :eyebrow="eyebrow" :title="title" :description="description">
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="f in features" :key="f.title" class="bg-card rounded-xl border p-6">
        <div v-if="f.icon" class="bg-accent text-primary mb-4 flex size-10 items-center justify-center rounded-lg">
          <component :is="f.icon" class="size-5" />
        </div>
        <h3 class="text-base font-semibold">{{ f.title }}</h3>
        <p class="text-muted-foreground mt-2 text-sm">{{ f.description }}</p>
      </div>
    </div>
  </LandingSection>
</template>
