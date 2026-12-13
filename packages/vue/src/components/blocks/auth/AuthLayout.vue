<script setup lang="ts">
import { AppLogo } from "@/components/ui/app-logo"

withDefaults(defineProps<{
  /**
   * `split` = green brand panel left, form right. `photo` = full campus photo left,
   * welcome text (`#intro`) + form + copyright right. `centered` = card in the middle.
   */
  variant?: "split" | "photo" | "centered"
  appName: string
  appSubtitle?: string
  logoSrc?: string
  /** Photo for the `photo` variant (e.g. the campus building), or a faint background on the `split` panel. */
  image?: string
  /** Alt text for the photo. Empty = decorative. */
  imageAlt?: string
  /** Headline on the brand panel (split). */
  tagline?: string
}>(), { variant: "split", imageAlt: "" })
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

  <div v-else-if="variant === 'photo'" class="grid min-h-dvh grid-cols-1 lg:grid-cols-[7fr_5fr]">
    <img v-if="image" :src="image" :alt="imageAlt" class="hidden size-full object-cover lg:block">
    <div v-else class="from-unu-800 to-unu-600 hidden bg-gradient-to-br lg:block" />
    <main class="bg-muted/40 flex min-h-dvh min-w-0 flex-col">
      <div class="space-y-3 px-6 pt-10 sm:px-12 sm:pt-14">
        <AppLogo v-if="!$slots.intro" :name="appName" :subtitle="appSubtitle" :src="logoSrc" />
        <slot name="intro" />
      </div>
      <div class="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-10">
        <div class="bg-card rounded-2xl border p-6 shadow-sm sm:p-8">
          <slot />
        </div>
      </div>
      <footer class="bg-muted text-muted-foreground border-t px-6 py-4 text-center text-xs leading-relaxed">
        <slot name="footer">© {{ new Date().getFullYear() }} Universitas Nahdlatul Ulama Yogyakarta</slot>
      </footer>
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
