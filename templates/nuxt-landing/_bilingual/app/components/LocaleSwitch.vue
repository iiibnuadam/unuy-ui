<!-- Goes to the same page in the other language. Sits in the navbar `actions` slot. -->
<script setup lang="ts">
import { Languages } from '@lucide/vue'

defineProps<{ /** White text, for the campus navbar over the dark hero. */ inverted?: boolean }>()

const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const other = computed(() => locales.value.find(l => l.code !== locale.value)!)
</script>

<template>
  <UiButton as-child variant="ghost" size="sm" :class="inverted && 'text-white hover:bg-white/10 hover:text-white'">
    <NuxtLink :to="switchLocalePath(other.code)" :hreflang="other.language" :aria-label="other.name">
      <Languages /> {{ other.code.toUpperCase() }}
    </NuxtLink>
  </UiButton>
</template>
