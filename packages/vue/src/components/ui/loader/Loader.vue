<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"
import { Illustration } from "@/components/ui/illustration"
import { unuLogo } from "@/lib/unu-logo"

const props = withDefaults(defineProps<{
  /** `logo` = UNU emblem inside a spinning ring (SSO, switching module). `illustration` = "tasks" picture (long jobs). */
  variant?: "logo" | "illustration"
  title?: string
  description?: string
  /** Cover the whole screen (fixed, above everything). Otherwise it fills its container. */
  fullscreen?: boolean
  logoSrc?: string
  class?: HTMLAttributes["class"]
}>(), { variant: "logo", title: "Mohon Tunggu", logoSrc: unuLogo })
</script>

<template>
  <div
    data-slot="loader"
    role="status"
    aria-live="polite"
    :class="cn(
      'bg-background flex flex-col items-center justify-center gap-5 p-6 text-center',
      fullscreen ? 'fixed inset-0 z-[100]' : 'size-full min-h-60',
      props.class,
    )"
  >
    <div v-if="variant === 'logo'" class="relative flex size-16 items-center justify-center">
      <span class="border-muted border-t-primary absolute inset-0 animate-spin rounded-full border-4" aria-hidden="true" />
      <img :src="logoSrc" alt="" class="size-9 object-contain" draggable="false">
    </div>
    <Illustration v-else name="tasks" />
    <div class="space-y-1">
      <p class="text-foreground text-base font-semibold">{{ title }}</p>
      <p v-if="description" class="text-muted-foreground mx-auto max-w-xs text-sm">{{ description }}</p>
    </div>
    <div v-if="variant === 'logo'" class="bg-muted h-1 w-40 overflow-hidden rounded-full" aria-hidden="true">
      <div class="bg-primary h-full w-1/3 animate-[unu-loader-bar_1.2s_ease-in-out_infinite] rounded-full" />
    </div>
    <slot />
  </div>
</template>

<style>
@keyframes unu-loader-bar {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(300%); }
}
@media (prefers-reduced-motion: reduce) {
  [data-slot="loader"] .animate-spin, [data-slot="loader"] [class*="unu-loader-bar"] { animation-duration: 3s; }
}
</style>
