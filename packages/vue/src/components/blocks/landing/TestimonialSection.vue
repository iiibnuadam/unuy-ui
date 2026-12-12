<script setup lang="ts">
import type { LandingTestimonial } from "./types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import LandingSection from "./LandingSection.vue"

defineProps<{ id?: string, eyebrow?: string, title?: string, testimonials: LandingTestimonial[] }>()
</script>

<template>
  <LandingSection :id="id" :eyebrow="eyebrow" :title="title">
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <figure v-for="t in testimonials" :key="t.name" class="bg-card flex flex-col justify-between gap-6 rounded-xl border p-6">
        <blockquote class="text-sm leading-relaxed">“{{ t.quote }}”</blockquote>
        <figcaption class="flex items-center gap-3">
          <Avatar class="size-9">
            <AvatarImage v-if="t.avatar" :src="t.avatar" :alt="t.name" />
            <AvatarFallback>{{ t.name.slice(0, 2).toUpperCase() }}</AvatarFallback>
          </Avatar>
          <div>
            <p class="text-sm font-semibold">{{ t.name }}</p>
            <p v-if="t.role" class="text-muted-foreground text-xs">{{ t.role }}</p>
          </div>
        </figcaption>
      </figure>
    </div>
  </LandingSection>
</template>
