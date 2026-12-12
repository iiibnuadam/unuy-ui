<script setup lang="ts">
import type { CampusQuote } from "./types"
import { Quote } from "@lucide/vue"
import { cn } from "cn"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

withDefaults(defineProps<{
  items: CampusQuote[]
  /** Cards on a dark section (default) or a light one. */
  dark?: boolean
}>(), { dark: true })

const navDark = "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
</script>

<template>
  <Carousel :opts="{ align: 'start', loop: true }" class="mx-auto">
    <CarouselContent>
      <CarouselItem v-for="item in items" :key="item.name" class="md:basis-1/2 xl:basis-2/5">
        <figure :class="cn('relative flex h-full flex-col gap-6 rounded-br-[48px] p-8 sm:p-12', dark ? 'bg-white/10 text-white' : 'text-ink border bg-slate-50')">
          <span class="bg-gold absolute top-0 right-0 rounded-bl-xl p-4 text-white"><Quote class="size-5" aria-hidden="true" /></span>
          <figcaption class="flex items-center gap-4">
            <img v-if="item.avatar" :src="item.avatar" :alt="item.name" loading="lazy" class="size-14 shrink-0 rounded-full border-2 border-white/10 object-cover sm:size-16">
            <div class="space-y-1">
              <p v-if="item.tag" :class="cn('w-fit rounded-full border px-1.5 text-xs', dark ? 'border-white' : 'border-ink/40')">{{ item.tag }}</p>
              <p class="text-xl font-bold">{{ item.name }}</p>
              <p v-if="item.role" :class="cn('flex items-center gap-2 text-xs', dark ? 'text-gray-400' : 'text-ink/60')">
                <span class="h-px w-2.5 bg-current" aria-hidden="true" />{{ item.role }}
              </p>
            </div>
          </figcaption>
          <blockquote class="text-lg whitespace-pre-line italic">{{ item.quote }}</blockquote>
        </figure>
      </CarouselItem>
    </CarouselContent>
    <div class="mt-8 flex justify-center gap-3">
      <CarouselPrevious :class="cn('static translate-y-0', dark && navDark)" />
      <CarouselNext :class="cn('static translate-y-0', dark && navDark)" />
    </div>
  </Carousel>
</template>
