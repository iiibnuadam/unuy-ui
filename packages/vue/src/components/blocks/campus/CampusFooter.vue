<script setup lang="ts">
import type { CampusContact, CampusFooterColumn, CampusSocial } from "./types"

withDefaults(defineProps<{
  logoSrc: string
  logoAlt?: string
  subLogoSrc?: string
  tagline?: string[]
  socials?: CampusSocial[]
  columns?: CampusFooterColumn[]
  contacts?: CampusContact[]
  contactTitle?: string
  copyright?: string
  note?: string
}>(), { logoAlt: "Logo", contactTitle: "Kontak", copyright: `© ${new Date().getFullYear()} UNU Yogyakarta. All rights reserved.` })
</script>

<template>
  <footer class="text-ink w-full bg-white">
    <div class="container mx-auto grid grid-cols-1 gap-10 px-6 pt-16 pb-8 lg:grid-cols-3">
      <div class="space-y-6">
        <div class="flex items-center gap-4">
          <img :src="logoSrc" :alt="logoAlt" class="h-12 w-auto">
          <template v-if="subLogoSrc">
            <span class="bg-gold h-12 w-px" aria-hidden="true" />
            <img :src="subLogoSrc" alt="" class="h-10 w-auto">
          </template>
        </div>
        <div v-if="tagline" class="text-sm"><p v-for="t in tagline" :key="t">{{ t }}</p></div>
        <div v-if="socials?.length" class="flex gap-3">
          <a v-for="s in socials" :key="s.href" :href="s.href" target="_blank" rel="noopener noreferrer" :aria-label="s.label" class="text-gold bg-gold/10 hover:bg-gold/20 rounded-md p-2 transition-colors">
            <component :is="s.icon" class="size-5" />
          </a>
        </div>
      </div>
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div v-for="col in columns" :key="col.title">
          <h3 class="mb-4 text-lg font-bold">{{ col.title }}</h3>
          <ul class="space-y-2 text-sm">
            <li v-for="l in col.links" :key="l.href"><a :href="l.href" class="hover:text-gold transition-colors">{{ l.label }}</a></li>
          </ul>
        </div>
      </div>
      <div v-if="contacts?.length">
        <h3 class="mb-4 text-lg font-bold">{{ contactTitle }}</h3>
        <ul class="space-y-3 text-sm">
          <li v-for="c in contacts" :key="c.text" class="flex gap-3">
            <component :is="c.icon" class="text-gold size-5 shrink-0" aria-hidden="true" />
            <a v-if="c.href" :href="c.href" class="hover:text-gold">{{ c.text }}</a>
            <span v-else>{{ c.text }}</span>
          </li>
        </ul>
      </div>
    </div>
    <div class="container mx-auto flex flex-col justify-between gap-3 border-t border-[#d2c9bc] px-6 pt-8 pb-12 text-xs lg:flex-row">
      <p>{{ copyright }}</p>
      <p v-if="note">{{ note }}</p>
    </div>
  </footer>
</template>
