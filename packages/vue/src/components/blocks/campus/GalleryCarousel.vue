<script setup lang="ts">
import type { CampusImage } from "./types"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

defineProps<{ images: CampusImage[] }>()
</script>

<template>
  <Carousel :opts="{ align: 'start', loop: true }">
    <CarouselContent class="-ml-3">
      <CarouselItem v-for="img in images" :key="img.src" class="pl-3 sm:basis-1/2 xl:basis-1/4">
        <figure class="bg-muted relative h-72 overflow-hidden rounded-sm shadow-md">
          <img :src="img.src" :alt="img.alt ?? ''" loading="lazy" class="size-full object-cover transition-transform duration-500 hover:scale-105">
          <figcaption v-if="img.caption" class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-4 text-sm font-medium text-white">{{ img.caption }}</figcaption>
        </figure>
      </CarouselItem>
    </CarouselContent>
    <div class="mt-8 flex justify-center gap-3">
      <CarouselPrevious class="static translate-y-0" />
      <CarouselNext class="static translate-y-0" />
    </div>
  </Carousel>
</template>
