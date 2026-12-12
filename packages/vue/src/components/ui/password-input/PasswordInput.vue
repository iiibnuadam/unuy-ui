<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Check, Eye, EyeOff, X } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref } from "vue"

export interface PasswordRule {
  label: string
  test: (value: string) => boolean
}

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  placeholder?: string
  autocomplete?: string
  disabled?: boolean
  required?: boolean
  invalid?: boolean
  /** Used by the default "minimum length" rule. */
  minLength?: number
  /** Replace the default rules (length, lowercase, uppercase, number, symbol). */
  rules?: PasswordRule[]
  /** Segmented strength bar under the field. */
  showStrength?: boolean
  /** "Level" + checklist of rules. */
  showHints?: boolean
  /** Eye button to reveal the password. */
  toggleable?: boolean
  class?: HTMLAttributes["class"]
  inputClass?: HTMLAttributes["class"]
}>(), {
  placeholder: "Masukkan password",
  autocomplete: "new-password",
  minLength: 8,
  showStrength: false,
  showHints: false,
  toggleable: true,
})

const model = defineModel<string>({ default: "" })
const visible = ref(false)

const activeRules = computed<PasswordRule[]>(() => props.rules ?? [
  { label: `Minimal ${props.minLength} karakter`, test: v => v.length >= props.minLength },
  { label: "Mengandung huruf kecil", test: v => /[a-z]/.test(v) },
  { label: "Mengandung huruf besar", test: v => /[A-Z]/.test(v) },
  { label: "Mengandung angka", test: v => /\d/.test(v) },
  { label: "Mengandung karakter khusus", test: v => /[^A-Za-z0-9]/.test(v) },
])
const results = computed(() => activeRules.value.map(r => r.test(model.value)))
/** Number of rules passed (0…rules.length). */
const score = computed(() => results.value.filter(Boolean).length)
const level = computed(() => {
  if (!model.value) return "Kosong"
  const r = score.value / activeRules.value.length
  return r === 1 ? "Kuat" : r >= 0.6 ? "Sedang" : "Lemah"
})
const valid = computed(() => score.value === activeRules.value.length)

defineExpose({ score, level, valid })
</script>

<template>
  <div data-slot="password-input" :class="cn('space-y-2', props.class)">
    <div class="relative">
      <input
        :id="id"
        v-model="model"
        :type="visible ? 'text' : 'password'"
        :name="name"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :disabled="disabled"
        :required="required"
        :aria-invalid="invalid || undefined"
        :class="cn(
          'placeholder:text-muted-foreground dark:bg-input/30 border-input h-11.5 w-full min-w-0 rounded-lg border bg-transparent px-4 py-2.5 text-base outline-none transition-[color,box-shadow] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-3',
          'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
          toggleable && 'pe-11',
          inputClass,
        )"
      >
      <button
        v-if="toggleable"
        type="button"
        :disabled="disabled"
        :aria-label="visible ? 'Sembunyikan password' : 'Tampilkan password'"
        :aria-pressed="visible"
        class="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex w-11 items-center justify-center rounded-e-lg outline-none focus-visible:ring-3"
        @click="visible = !visible"
      >
        <EyeOff v-if="visible" class="size-4" />
        <Eye v-else class="size-4" />
      </button>
    </div>

    <div v-if="showStrength" class="flex gap-1" aria-hidden="true">
      <span
        v-for="(_, i) in activeRules"
        :key="i"
        :class="cn('h-1.5 flex-1 rounded-full transition-colors', i < score ? (valid ? 'bg-success' : 'bg-primary') : 'bg-muted')"
      />
    </div>

    <div v-if="showHints" class="space-y-1.5 text-xs" aria-live="polite">
      <p class="text-muted-foreground">Level: <span class="text-foreground font-semibold">{{ level }}</span></p>
      <ul class="space-y-1">
        <li
          v-for="(r, i) in activeRules"
          :key="r.label"
          :class="cn('flex items-center gap-1.5', results[i] ? 'text-success' : 'text-muted-foreground')"
        >
          <Check v-if="results[i]" class="size-3.5" aria-hidden="true" />
          <X v-else class="size-3.5" aria-hidden="true" />
          {{ r.label }}<span class="sr-only">{{ results[i] ? ' (terpenuhi)' : ' (belum)' }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>
