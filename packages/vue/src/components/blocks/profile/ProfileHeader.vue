<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { ProfileBadge, ProfileMeta } from "./types"
import { cn } from "cn"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

const props = defineProps<{
  name: string
  /** Line under the name, e.g. NIM · program studi. */
  subtitle?: string
  avatar?: string
  /** Cover image; without it a UNU green gradient is used. */
  cover?: string
  badges?: ProfileBadge[]
  /** Small facts with an icon: email, phone, location, join date… */
  meta?: ProfileMeta[]
  class?: HTMLAttributes["class"]
}>()

const initials = (n: string) => n.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase()
</script>

<template>
  <section :class="cn('bg-card overflow-hidden rounded-xl border shadow-2xs', props.class)">
    <div
      class="h-28 bg-cover bg-center sm:h-36"
      :class="!cover && 'from-unu-700 via-unu-600 to-unu-400 bg-gradient-to-r'"
      :style="cover ? { backgroundImage: `url(${cover})` } : undefined"
    />
    <div class="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-start sm:gap-5">
      <Avatar class="border-card -mt-12 size-24 shrink-0 border-4 text-2xl sm:-mt-14 sm:size-28">
        <AvatarImage v-if="avatar" :src="avatar" :alt="name" />
        <AvatarFallback class="bg-unu-100 text-unu-800 font-semibold">{{ initials(name) }}</AvatarFallback>
      </Avatar>
      <div class="min-w-0 flex-1 sm:pt-4">
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="text-xl font-semibold">{{ name }}</h2>
          <Badge v-for="b in badges" :key="b.label" :variant="b.variant ?? 'soft'" size="sm">{{ b.label }}</Badge>
        </div>
        <p v-if="subtitle" class="text-muted-foreground mt-0.5 text-sm">{{ subtitle }}</p>
        <ul v-if="meta?.length" class="text-muted-foreground mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
          <li v-for="m in meta" :key="m.label" class="flex items-center gap-1.5">
            <component :is="m.icon" v-if="m.icon" class="size-4 shrink-0" aria-hidden="true" />
            <a v-if="m.href" :href="m.href" class="hover:text-foreground underline-offset-4 hover:underline">{{ m.label }}</a>
            <span v-else>{{ m.label }}</span>
          </li>
        </ul>
      </div>
      <div v-if="$slots.actions" class="flex shrink-0 flex-wrap gap-2 sm:pt-4">
        <slot name="actions" />
      </div>
    </div>
    <div v-if="$slots.default" class="border-t">
      <slot />
    </div>
  </section>
</template>
