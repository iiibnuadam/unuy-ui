<script setup lang="ts">
import type { LandingFaq } from "./types"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import LandingSection from "./LandingSection.vue"

withDefaults(defineProps<{ id?: string, title?: string, description?: string, faqs: LandingFaq[] }>(), { title: "Pertanyaan yang sering diajukan" })
</script>

<template>
  <LandingSection :id="id" :title="title" :description="description">
    <Accordion type="single" collapsible class="mx-auto max-w-3xl">
      <AccordionItem v-for="(f, i) in faqs" :key="i" :value="`faq-${i}`">
        <AccordionTrigger class="text-left text-base">{{ f.question }}</AccordionTrigger>
        <AccordionContent class="text-muted-foreground">{{ f.answer }}</AccordionContent>
      </AccordionItem>
    </Accordion>
  </LandingSection>
</template>
