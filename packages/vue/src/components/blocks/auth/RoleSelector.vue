<script setup lang="ts">
import { Check } from "@lucide/vue"
import { Button } from "@/components/ui/button"
import AuthHeading from "./AuthHeading.vue"

export interface RoleOption { value: string, label: string }

withDefaults(defineProps<{
  roles: (RoleOption | string)[]
  title?: string
  description?: string
  submitLabel?: string
  loading?: boolean
}>(), { title: "Pilih Hak Akses", description: "Pilih hak akses untuk masuk ke sistem.", submitLabel: "Masuk" })

const emit = defineEmits<{ submit: [value: string] }>()
const selected = defineModel<string>()

const opt = (r: RoleOption | string): RoleOption => typeof r === "string" ? { value: r, label: r } : r
</script>

<template>
  <form class="space-y-6" @submit.prevent="selected && emit('submit', selected)">
    <AuthHeading :title="title" :description="description" class="text-center" />
    <div role="radiogroup" :aria-label="title" class="space-y-2">
      <button
        v-for="r in roles.map(opt)"
        :key="r.value"
        type="button"
        role="radio"
        :aria-checked="selected === r.value"
        :data-state="selected === r.value ? 'checked' : 'unchecked'"
        class="bg-card hover:bg-muted focus-visible:ring-ring/50 data-[state=checked]:border-primary data-[state=checked]:bg-accent data-[state=checked]:text-accent-foreground relative flex h-11.5 w-full items-center justify-center rounded-lg border px-10 text-sm font-medium transition-colors outline-none focus-visible:ring-3"
        @click="selected = r.value"
      >
        {{ r.label }}
        <Check v-if="selected === r.value" class="text-primary absolute right-4 size-4" aria-hidden="true" />
      </button>
    </div>
    <Button type="submit" class="w-full" :disabled="!selected" :loading="loading">{{ submitLabel }}</Button>
  </form>
</template>
