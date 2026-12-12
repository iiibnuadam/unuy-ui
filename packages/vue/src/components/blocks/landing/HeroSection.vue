<script setup lang="ts">
import type { LandingLink } from "./types"
import { ArrowRight } from "@lucide/vue"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

withDefaults(defineProps<{
  title: string
  description?: string
  badge?: string
  primary?: LandingLink
  secondary?: LandingLink
  /** Image on the right (`split`) or below (`centered`). */
  image?: string
  imageAlt?: string
  variant?: "centered" | "split"
}>(), { variant: "centered", imageAlt: "" })
</script>

<template>
  <section class="relative overflow-hidden px-4 py-20 sm:py-28">
    <div class="from-unu-50 dark:from-unu-950/40 pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b to-transparent" />
    <div :class="variant === 'split' ? 'mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2' : 'mx-auto max-w-3xl text-center'">
      <div>
        <Badge v-if="badge" variant="outline" class="bg-background mb-5">{{ badge }}</Badge>
        <h1 class="text-foreground text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{{ title }}</h1>
        <p v-if="description" class="text-muted-foreground mt-5 text-lg text-pretty">{{ description }}</p>
        <div :class="['mt-8 flex flex-wrap gap-3', variant === 'centered' && 'justify-center']">
          <Button v-if="primary" as="a" :href="primary.href" size="lg">{{ primary.label }} <ArrowRight /></Button>
          <Button v-if="secondary" as="a" :href="secondary.href" size="lg" variant="outline">{{ secondary.label }}</Button>
        </div>
        <slot />
      </div>
      <img v-if="image" :src="image" :alt="imageAlt" :class="['rounded-2xl border shadow-lg', variant === 'centered' && 'mx-auto mt-14 w-full']">
      <slot name="media" />
    </div>
  </section>
</template>
