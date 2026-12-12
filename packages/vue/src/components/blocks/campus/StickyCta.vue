<script setup lang="ts">
import type { CampusLink } from "./types"
import { useWindowScroll } from "@vueuse/core"
import { computed } from "vue"
import { Button } from "@/components/ui/button"

const props = withDefaults(defineProps<{
  text: string
  cta: CampusLink
  /** Show after scrolling this many pixels. */
  offset?: number
}>(), { offset: 600 })

const { y } = useWindowScroll()
const visible = computed(() => y.value > props.offset)
</script>

<template>
  <Transition enter-from-class="translate-y-full" leave-to-class="translate-y-full" enter-active-class="transition-transform duration-300" leave-active-class="transition-transform duration-300">
    <div v-if="visible" class="bg-ink fixed inset-x-0 bottom-0 z-40 text-white shadow-[0_-4px_16px_rgb(0_0_0/0.2)]">
      <div class="container mx-auto flex items-center justify-between gap-4 px-6 py-3">
        <p class="text-sm font-medium sm:text-base">{{ text }}</p>
        <Button as="a" :href="cta.href" variant="gold" class="shrink-0">{{ cta.label }}</Button>
      </div>
    </div>
  </Transition>
</template>
