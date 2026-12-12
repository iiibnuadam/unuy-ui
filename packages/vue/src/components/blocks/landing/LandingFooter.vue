<script setup lang="ts">
import type { LandingFooterColumn } from "./types"
import { AppLogo } from "@/components/ui/app-logo"

withDefaults(defineProps<{
  appName: string
  appSubtitle?: string
  logoSrc?: string
  description?: string
  columns?: LandingFooterColumn[]
  copyright?: string
}>(), { columns: () => [], copyright: "Universitas Nahdlatul Ulama Yogyakarta" })
</script>

<template>
  <footer class="bg-muted/40 border-t px-4 pt-14 pb-8">
    <div class="mx-auto max-w-6xl">
      <div class="grid gap-10 md:grid-cols-[2fr_repeat(3,1fr)]">
        <div class="space-y-4">
          <AppLogo :name="appName" :subtitle="appSubtitle" :src="logoSrc" />
          <p v-if="description" class="text-muted-foreground max-w-sm text-sm">{{ description }}</p>
        </div>
        <nav v-for="c in columns" :key="c.title" :aria-label="c.title">
          <p class="mb-3 text-sm font-semibold">{{ c.title }}</p>
          <ul class="space-y-2">
            <li v-for="l in c.links" :key="l.href"><a :href="l.href" class="text-muted-foreground hover:text-foreground text-sm">{{ l.label }}</a></li>
          </ul>
        </nav>
      </div>
      <p class="text-muted-foreground mt-12 border-t pt-6 text-xs">© {{ new Date().getFullYear() }} {{ copyright }}</p>
    </div>
  </footer>
</template>
