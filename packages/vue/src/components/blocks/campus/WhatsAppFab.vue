<script setup lang="ts">
import { MessageCircle } from "@lucide/vue"
import { computed } from "vue"

const props = withDefaults(defineProps<{
  /** International format without "+", e.g. 6281234567890. */
  phone: string
  message?: string
  label?: string
}>(), { label: "Chat via WhatsApp" })

const href = computed(() => `https://wa.me/${props.phone}${props.message ? `?text=${encodeURIComponent(props.message)}` : ""}`)
</script>

<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="label"
    class="group fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-lg transition-transform hover:scale-105"
  >
    <MessageCircle class="size-6" aria-hidden="true" />
    <span class="hidden pr-1 text-sm font-semibold sm:group-hover:inline">{{ label }}</span>
  </a>
</template>
