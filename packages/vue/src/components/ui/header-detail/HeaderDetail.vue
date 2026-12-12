<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { ArrowLeft } from "@lucide/vue"
import { cn } from "cn"

const props = defineProps<{
  title?: string
  subtitle?: string
  /** Info strip (status, URL, last update…). Value can be overridden with slot `field-<index>`. */
  fields?: { label: string, value?: string, icon?: Component }[]
  /** Shows a back button; emits `back`. */
  back?: boolean
  class?: HTMLAttributes["class"]
}>()

defineEmits<{ back: [] }>()
</script>

<template>
  <div
    data-slot="header-detail"
    :class="cn('from-unu-800 to-unu-600 relative overflow-hidden rounded-2xl bg-gradient-to-r p-6 text-white', props.class)"
  >
    <div :class="cn('flex flex-col gap-4 sm:flex-row sm:justify-between', fields?.length && !title ? 'sm:items-center' : 'sm:items-start')">
      <div class="flex items-start gap-3">
        <button
          v-if="back"
          type="button"
          aria-label="Kembali"
          class="mt-0.5 rounded-lg bg-white/15 p-1.5 transition-colors hover:bg-white/25"
          @click="$emit('back')"
        >
          <ArrowLeft class="size-4" />
        </button>
        <div class="space-y-2">
          <div v-if="$slots.badges" class="flex flex-wrap gap-2">
            <slot name="badges" />
          </div>
          <h1 v-if="title" class="text-xl font-semibold">{{ title }}</h1>
          <p v-if="subtitle" class="text-sm text-white/80">{{ subtitle }}</p>
          <dl v-if="fields?.length" class="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0 sm:divide-x sm:divide-white/20">
            <div v-for="(f, i) in fields" :key="f.label" class="space-y-1.5 sm:px-6 sm:first:pl-0">
              <dt class="inline-flex items-center gap-1 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase text-white/80">
                <component :is="f.icon" v-if="f.icon" class="size-3" aria-hidden="true" />{{ f.label }}
              </dt>
              <dd class="text-base"><slot :name="`field-${i}`">{{ f.value }}</slot></dd>
            </div>
          </dl>
          <slot />
        </div>
      </div>
      <div v-if="$slots.actions" class="text-foreground flex flex-wrap gap-2">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>
