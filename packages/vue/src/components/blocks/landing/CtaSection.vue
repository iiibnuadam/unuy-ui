<script setup lang="ts">
import type { LandingLink } from "./types"
import { Button } from "@/components/ui/button"

defineProps<{ title: string, description?: string, primary?: LandingLink, secondary?: LandingLink }>()
</script>

<template>
  <section class="px-4 py-16">
    <div class="from-unu-800 to-unu-600 mx-auto max-w-6xl rounded-2xl bg-gradient-to-r px-6 py-14 text-center text-white sm:px-12">
      <h2 class="text-3xl font-semibold tracking-tight text-balance">{{ title }}</h2>
      <p v-if="description" class="mx-auto mt-4 max-w-xl text-white/85">{{ description }}</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <Button v-if="primary" as="a" :href="primary.href" size="lg" variant="secondary">{{ primary.label }}</Button>
        <Button v-if="secondary" as="a" :href="secondary.href" size="lg" variant="ghost" class="text-white hover:bg-white/15 hover:text-white">{{ secondary.label }}</Button>
      </div>
    </div>
  </section>
</template>
