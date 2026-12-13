<script setup lang="ts">
import type { LandingPlan } from "./types"
import { Check } from "@lucide/vue"
import { cn } from "cn"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import LandingSection from "./LandingSection.vue"

withDefaults(defineProps<{ id?: string, eyebrow?: string, title?: string, description?: string, plans: LandingPlan[], popularLabel?: string }>(), { popularLabel: "Populer" })
</script>

<template>
  <LandingSection :id="id" :eyebrow="eyebrow" :title="title" :description="description">
    <div class="grid gap-6 lg:grid-cols-3">
      <div v-for="p in plans" :key="p.name" :class="cn('bg-card relative flex flex-col rounded-2xl border p-6', p.highlighted && 'border-primary ring-primary shadow-lg ring-1')">
        <Badge v-if="p.highlighted" class="absolute -top-3 left-6">{{ popularLabel }}</Badge>
        <h3 class="text-base font-semibold">{{ p.name }}</h3>
        <p v-if="p.description" class="text-muted-foreground mt-1 text-sm">{{ p.description }}</p>
        <p class="mt-6"><span class="text-4xl font-semibold">{{ p.price }}</span><span v-if="p.period" class="text-muted-foreground text-sm"> / {{ p.period }}</span></p>
        <ul class="mt-6 flex-1 space-y-3 text-sm">
          <li v-for="f in p.features" :key="f" class="flex gap-2"><Check class="text-primary mt-0.5 size-4 shrink-0" /> {{ f }}</li>
        </ul>
        <Button as="a" :href="p.cta.href" class="mt-8 w-full" :variant="p.highlighted ? 'default' : 'outline'">{{ p.cta.label }}</Button>
      </div>
    </div>
  </LandingSection>
</template>
