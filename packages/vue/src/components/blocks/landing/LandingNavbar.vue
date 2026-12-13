<script setup lang="ts">
import type { LandingLink } from "./types"
import { Menu, X } from "@lucide/vue"
import { ref } from "vue"
import { AppLogo } from "@/components/ui/app-logo"
import { Button } from "@/components/ui/button"

withDefaults(defineProps<{
  appName: string
  appSubtitle?: string
  logoSrc?: string
  links: LandingLink[]
  cta?: LandingLink
  /** aria-labels of the mobile menu button. */
  menuLabels?: { open: string, close: string }
}>(), { menuLabels: () => ({ open: "Buka menu", close: "Tutup menu" }) })

const open = ref(false)
</script>

<template>
  <header class="bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4" aria-label="Utama">
      <a href="/" class="shrink-0"><AppLogo :name="appName" :subtitle="appSubtitle" :src="logoSrc" /></a>
      <ul class="hidden items-center gap-6 md:flex">
        <li v-for="l in links" :key="l.href">
          <a :href="l.href" class="text-muted-foreground hover:text-foreground text-sm font-medium">{{ l.label }}</a>
        </li>
      </ul>
      <div class="flex items-center gap-2">
        <!-- Always visible, also on mobile: e.g. a language switcher. -->
        <slot name="actions" />
        <Button v-if="cta" as="a" :href="cta.href" class="hidden sm:inline-flex">{{ cta.label }}</Button>
        <Button variant="ghost" size="icon" class="md:hidden" :aria-label="open ? menuLabels.close : menuLabels.open" :aria-expanded="open" @click="open = !open">
          <X v-if="open" /><Menu v-else />
        </Button>
      </div>
    </nav>
    <ul v-if="open" class="space-y-1 border-t px-4 py-3 md:hidden">
      <li v-for="l in links" :key="l.href">
        <a :href="l.href" class="hover:bg-accent block rounded-lg px-3 py-2 text-sm font-medium" @click="open = false">{{ l.label }}</a>
      </li>
      <li v-if="cta"><Button as="a" :href="cta.href" class="mt-2 w-full">{{ cta.label }}</Button></li>
    </ul>
  </header>
</template>
