<script setup lang="ts">
import { AppLogo } from "@/components/ui/app-logo"

withDefaults(defineProps<{
  /** `split` = image/brand panel on the left, form on the right. `centered` = card in the middle. */
  variant?: "split" | "centered"
  appName: string
  appSubtitle?: string
  logoSrc?: string
  /** Background image for the brand panel (split) — optional. */
  image?: string
  /** Headline on the brand panel (split). */
  tagline?: string
}>(), { variant: "split" })
</script>

<template>
  <div v-if="variant === 'split'" class="grid min-h-dvh lg:grid-cols-2">
    <aside class="from-unu-800 to-unu-600 relative hidden overflow-hidden bg-gradient-to-br p-10 text-white lg:flex lg:flex-col lg:justify-between">
      <img v-if="image" :src="image" alt="" class="absolute inset-0 size-full object-cover opacity-25">
      <AppLogo :name="appName" :subtitle="appSubtitle" :src="logoSrc" class="relative [&_p]:text-white" />
      <div class="relative max-w-md space-y-3">
        <p v-if="tagline" class="text-3xl leading-tight font-semibold">{{ tagline }}</p>
        <slot name="aside" />
      </div>
      <p class="relative text-xs text-white/70">© {{ new Date().getFullYear() }} Universitas Nahdlatul Ulama Yogyakarta</p>
    </aside>
    <main class="flex items-center justify-center p-6 sm:p-10">
      <div class="w-full max-w-sm space-y-6">
        <AppLogo :name="appName" :subtitle="appSubtitle" :src="logoSrc" class="lg:hidden" />
        <slot />
      </div>
    </main>
  </div>

  <div v-else class="bg-muted flex min-h-dvh items-center justify-center p-6">
    <div class="w-full max-w-sm space-y-6">
      <AppLogo :name="appName" :subtitle="appSubtitle" :src="logoSrc" class="justify-center" />
      <div class="bg-card rounded-xl border p-6 shadow-sm">
        <slot />
      </div>
    </div>
  </div>
</template>
