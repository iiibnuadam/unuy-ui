<script setup lang="ts">
import type { DateValue } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { getLocalTimeZone, parseDate } from "@internationalized/date"
import { CalendarIcon } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref } from "vue"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const props = withDefaults(defineProps<{
  placeholder?: string
  /** BCP-47 locale for the label. */
  locale?: string
  /** ISO date `YYYY-MM-DD`. */
  min?: string
  max?: string
  disabled?: boolean
  invalid?: boolean
  id?: string
  class?: HTMLAttributes["class"]
}>(), {
  placeholder: "Pilih tanggal",
  locale: "id-ID",
})

/** ISO date string `YYYY-MM-DD` (what most APIs expect). */
const model = defineModel<string | null>({ default: null })
const open = ref(false)

const value = computed<DateValue | undefined>({
  get: () => (model.value ? parseDate(model.value) : undefined),
  set: (v) => {
    model.value = v ? v.toString() : null
    open.value = false
  },
})

const label = computed(() => value.value
  ? new Intl.DateTimeFormat(props.locale, { dateStyle: "long" }).format(value.value.toDate(getLocalTimeZone()))
  : props.placeholder)
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button
        :id="id"
        variant="outline"
        :disabled="disabled"
        :aria-invalid="invalid || undefined"
        :class="cn('aria-invalid:border-destructive w-full min-w-0 justify-start font-normal', !value && 'text-muted-foreground', props.class)"
      >
        <CalendarIcon />
        <span class="truncate">{{ label }}</span>
      </Button>
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0" align="start">
      <Calendar
        v-model="value"
        :locale="locale"
        :min-value="min ? parseDate(min) : undefined"
        :max-value="max ? parseDate(max) : undefined"
        layout="month-and-year"
        initial-focus
      />
    </PopoverContent>
  </Popover>
</template>
