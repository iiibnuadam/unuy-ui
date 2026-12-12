<script setup lang="ts">
defineProps<{
  title?: string
  logos: { src: string, alt: string }[]
}>()
</script>

<template>
  <section class="px-4 py-12">
    <div class="mx-auto max-w-6xl">
      <p v-if="title" class="text-muted-foreground mb-8 text-center text-sm font-medium">{{ title }}</p>
      <div class="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        <img v-for="l in logos" :key="l.src" :src="l.src" :alt="l.alt" class="h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
      </div>
    </div>
  </section>
</template>
