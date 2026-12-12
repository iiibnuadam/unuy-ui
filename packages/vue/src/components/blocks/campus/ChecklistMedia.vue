<script setup lang="ts">
import type { CampusChecklistItem } from "./types"
import { CircleCheck } from "@lucide/vue"
import { cn } from "cn"

withDefaults(defineProps<{
  items: CampusChecklistItem[]
  image: string
  imageAlt?: string
  /** Image on the right (default) or left. */
  imageSide?: "left" | "right"
  dark?: boolean
}>(), { imageAlt: "", imageSide: "right" })
</script>

<template>
  <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
    <ul :class="cn('lg:col-span-5', dark ? 'divide-y divide-white/20' : 'divide-y divide-black/10', imageSide === 'left' && 'lg:order-last')">
      <li v-for="item in items" :key="item.title" class="flex gap-3 px-2 py-6 sm:px-8">
        <CircleCheck class="text-gold mt-0.5 size-6 shrink-0" aria-hidden="true" />
        <div>
          <p class="mb-1 text-lg font-bold">{{ item.title }}</p>
          <p v-if="item.description" :class="cn('text-sm', dark ? 'text-white/80' : 'text-ink/75')">{{ item.description }}</p>
        </div>
      </li>
    </ul>
    <div class="relative order-first min-h-60 md:min-h-100 lg:order-none lg:col-span-7 lg:min-h-full">
      <img :src="image" :alt="imageAlt" loading="lazy" class="absolute inset-0 size-full rounded-tl-3xl rounded-br-3xl object-cover md:rounded-tl-[48px] md:rounded-br-[48px]">
    </div>
  </div>
</template>
