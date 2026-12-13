<script setup lang="ts">
import type { CampusLink } from "./types"
import { Menu, X } from "@lucide/vue"
import { useWindowScroll } from "@vueuse/core"
import { cn } from "cn"
import { computed, ref } from "vue"
import { Button } from "@/components/ui/button"

const props = withDefaults(defineProps<{
  logoSrc: string
  logoAlt?: string
  /** Second logo after a gold divider (e.g. PMB, event). */
  subLogoSrc?: string
  links: CampusLink[]
  login?: CampusLink
  cta?: CampusLink
  /** Start transparent over a dark hero; turns white after scrolling. */
  transparent?: boolean
  homeHref?: string
  /** aria-labels of the mobile menu button. */
  menuLabels?: { open: string, close: string }
}>(), { logoAlt: "Logo", transparent: true, homeHref: "/", menuLabels: () => ({ open: "Buka menu", close: "Tutup menu" }) })

const { y } = useWindowScroll()
const open = ref(false)
const solid = computed(() => !props.transparent || y.value > 24 || open.value)
</script>

<template>
  <header
    :class="cn(
      'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
      solid ? 'text-ink border-b border-black/5 bg-white/90 shadow-sm backdrop-blur' : 'bg-transparent text-white',
    )"
  >
    <nav class="container mx-auto flex h-[70px] items-center justify-between gap-6 px-6" aria-label="Utama">
      <a :href="homeHref" class="flex shrink-0 items-center gap-3">
        <img :src="logoSrc" :alt="logoAlt" class="h-10 w-auto">
        <template v-if="subLogoSrc">
          <span class="bg-gold h-9 w-px" aria-hidden="true" />
          <img :src="subLogoSrc" alt="" class="h-8 w-auto">
        </template>
      </a>
      <ul class="hidden items-center gap-7 lg:flex">
        <li v-for="l in links" :key="l.href">
          <a :href="l.href" class="hover:text-gold text-sm font-medium transition-colors">{{ l.label }}</a>
        </li>
      </ul>
      <div class="flex items-center gap-2">
        <!-- Always visible, also on mobile: e.g. a language switcher. `solid` = the bar is white. -->
        <slot name="actions" :solid="solid" />
        <Button
          v-if="login"
          as="a"
          :href="login.href"
          variant="outline"
          :class="cn('hidden sm:inline-flex', !solid && 'border-white bg-transparent text-white hover:bg-white/10 hover:text-white')"
        >
          {{ login.label }}
        </Button>
        <Button v-if="cta" as="a" :href="cta.href" variant="gold" class="hidden sm:inline-flex">{{ cta.label }}</Button>
        <Button
          variant="ghost"
          size="icon"
          :class="cn('lg:hidden', !solid && 'text-white hover:bg-white/10 hover:text-white')"
          :aria-label="open ? menuLabels.close : menuLabels.open"
          :aria-expanded="open"
          @click="open = !open"
        >
          <X v-if="open" /><Menu v-else />
        </Button>
      </div>
    </nav>
    <div v-if="open" class="text-ink space-y-1 border-t bg-white px-6 py-4 lg:hidden">
      <a v-for="l in links" :key="l.href" :href="l.href" class="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-50" @click="open = false">{{ l.label }}</a>
      <div class="flex gap-2 pt-2">
        <Button v-if="login" as="a" :href="login.href" variant="outline" class="flex-1">{{ login.label }}</Button>
        <Button v-if="cta" as="a" :href="cta.href" variant="gold" class="flex-1">{{ cta.label }}</Button>
      </div>
    </div>
  </header>
</template>
