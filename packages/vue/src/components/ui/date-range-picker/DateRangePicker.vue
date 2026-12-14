<script setup lang="ts">
import type { DateRange } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { getLocalTimeZone, parseDate } from "@internationalized/date"
import { CalendarIcon, X } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref } from "vue"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RangeCalendar } from "@/components/ui/range-calendar"

export interface DateRangeValue { start: string | null, end: string | null }

const props = withDefaults(defineProps<{
  placeholder?: string
  locale?: string
  /** ISO `YYYY-MM-DD`. */
  min?: string
  max?: string
  /** Months shown side by side. */
  months?: 1 | 2
  clearable?: boolean
  disabled?: boolean
  invalid?: boolean
  id?: string
  class?: HTMLAttributes["class"]
}>(), { placeholder: "Pilih rentang tanggal", locale: "id-ID", months: 2, clearable: true })

/** `{ start, end }` as ISO strings. */
const model = defineModel<DateRangeValue>({ default: () => ({ start: null, end: null }) })
const open = ref(false)

const value = computed<DateRange>({
  get: () => ({
    start: model.value.start ? parseDate(model.value.start) : undefined,
    end: model.value.end ? parseDate(model.value.end) : undefined,
  }),
  set: (v) => {
    model.value = { start: v.start?.toString() ?? null, end: v.end?.toString() ?? null }
    if (v.start && v.end) open.value = false
  },
})

const fmt = computed(() => new Intl.DateTimeFormat(props.locale, { dateStyle: "medium" }))
const label = computed(() => {
  const { start, end } = value.value
  if (!start) return props.placeholder
  const s = fmt.value.format(start.toDate(getLocalTimeZone()))
  return end ? `${s} – ${fmt.value.format(end.toDate(getLocalTimeZone()))}` : s
})
const hasValue = computed(() => !!model.value.start)
</script>

<template>
  <Popover v-model:open="open">
    <div data-slot="date-range-picker" :class="cn('relative w-full sm:w-auto', props.class)">
      <PopoverTrigger as-child>
        <Button
          :id="id"
          variant="outline"
          :disabled="disabled"
          :aria-invalid="invalid || undefined"
          :class="cn('aria-invalid:border-destructive w-full min-w-0 justify-start font-normal', !hasValue && 'text-muted-foreground', clearable && hasValue && 'pe-10!')"
        >
          <CalendarIcon />
          <span class="truncate">{{ label }}</span>
        </Button>
      </PopoverTrigger>
      <button
        v-if="clearable && hasValue && !disabled"
        type="button"
        aria-label="Hapus tanggal"
        class="text-muted-foreground hover:text-foreground absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-0.5"
        @click="model = { start: null, end: null }"
      >
        <X class="size-3.5" />
      </button>
    </div>
    <PopoverContent class="w-auto p-0" align="start">
      <RangeCalendar
        v-model="value"
        :locale="locale"
        :number-of-months="months"
        :min-value="min ? parseDate(min) : undefined"
        :max-value="max ? parseDate(max) : undefined"
        initial-focus
      />
    </PopoverContent>
  </Popover>
</template>
