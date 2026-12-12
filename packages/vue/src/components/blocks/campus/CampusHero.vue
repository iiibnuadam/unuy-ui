<script setup lang="ts">
import type { CampusLink } from "./types"
import { ArrowDown } from "@lucide/vue"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

const props = withDefaults(defineProps<{
  title: string
  description?: string
  /** Gold-bordered pill above the title. */
  badge?: string
  image: string
  /** Separate image for small screens. */
  mobileImage?: string
  primary?: CampusLink
  secondary?: CampusLink
  /** `left` (web-pmb) or `center` (web-unu). */
  align?: "left" | "center"
  /** Full viewport height (default) or a shorter page banner. */
  size?: "full" | "banner"
  /** Anchor for the bouncing "scroll down" button. */
  scrollTo?: string
  display?: boolean
}>(), { align: "left", size: "full" })
</script>

<template>
  <section :class="cn('relative isolate overflow-hidden text-white', props.size === 'full' ? 'min-h-dvh' : 'min-h-[420px]')">
    <picture>
      <source v-if="mobileImage" :srcset="mobileImage" media="(max-width: 767px)">
      <img :src="image" alt="" fetchpriority="high" class="absolute inset-0 -z-20 size-full object-cover">
    </picture>
    <div class="absolute inset-0 -z-10 bg-[linear-gradient(28.7deg,var(--ink)_33%,rgb(25_23_24/0.64)_80%)]" />
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgb(191_140_22/0.18),transparent_60%)]" />

    <div
      :class="cn(
        'container mx-auto flex px-6 pt-[110px] pb-24',
        props.size === 'full' ? 'min-h-dvh items-center' : 'min-h-[420px] items-end',
        align === 'center' && 'justify-center text-center',
      )"
    >
      <div :class="cn('max-w-3xl', align === 'center' && 'flex flex-col items-center')">
        <p v-if="badge" class="border-gold mb-6 inline-flex items-center gap-2 rounded-full border bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm sm:text-sm">
          <span class="bg-gold size-2 rounded-full" aria-hidden="true" />{{ badge }}
        </p>
        <h1 :class="cn('text-4xl leading-tight font-bold text-balance lg:text-6xl', display && 'font-display')">
          <slot name="title">{{ title }}</slot>
        </h1>
        <p v-if="description" class="mt-5 max-w-2xl text-base text-pretty text-white/85 lg:text-lg">{{ description }}</p>
        <div v-if="primary || secondary" :class="cn('mt-8 flex flex-wrap gap-3', align === 'center' && 'justify-center')">
          <Button v-if="primary" as="a" :href="primary.href" size="lg" variant="gold">{{ primary.label }}</Button>
          <Button v-if="secondary" as="a" :href="secondary.href" size="lg" variant="outline" class="border-white bg-transparent text-white hover:bg-white/10 hover:text-white">
            {{ secondary.label }}
          </Button>
        </div>
        <slot />
      </div>
    </div>

    <a
      v-if="scrollTo"
      :href="scrollTo"
      class="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs text-white/80"
      aria-label="Gulir ke bawah"
    >
      <span class="animate-bounce rounded-full border border-white px-0.5 py-2"><ArrowDown class="size-4" /></span>
    </a>
  </section>
</template>
