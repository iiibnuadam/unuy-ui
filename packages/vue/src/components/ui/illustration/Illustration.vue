<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { IllustrationName } from "./names"
import { cn } from "cn"
import { onMounted, ref, watch } from "vue"

const props = withDefaults(defineProps<{
  /** Which picture. See `illustrationNames`. */
  name: IllustrationName
  /** Alt text. Leave empty when the text next to it already says the same (the usual case). */
  alt?: string
  class?: HTMLAttributes["class"]
}>(), { alt: "" })

// One small module per picture, loaded on demand, so an app pays only for the pictures it shows.
const files = import.meta.glob<string>("./assets/*.{svg,webp}", { import: "default" })
const src = ref<string>()

async function load() {
  const key = Object.keys(files).find(k => k.slice(9).replace(/\.\w+$/, "") === props.name)
  src.value = key ? await files[key]!() : undefined
}
// ponytail: client-only load, the box keeps its size until the picture arrives; inline them if SSR markup must include it.
onMounted(() => {
  load()
  watch(() => props.name, load)
})
</script>

<template>
  <span data-slot="illustration" :data-name="name" :class="cn('inline-block aspect-[5/4] w-50 shrink-0', props.class)">
    <img v-if="src" :src="src" :alt="alt" :aria-hidden="alt ? undefined : 'true'" class="size-full object-contain" draggable="false">
  </span>
</template>
