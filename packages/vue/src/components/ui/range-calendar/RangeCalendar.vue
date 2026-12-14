<script lang="ts" setup>
import type { RangeCalendarRootEmits, RangeCalendarRootProps } from "reka-ui"
import type { DateValue } from "@internationalized/date"
import type { HTMLAttributes } from "vue"
import { getLocalTimeZone } from "@internationalized/date"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { RangeCalendarRoot, useForwardPropsEmits } from "reka-ui"
import { RangeCalendarCell, RangeCalendarCellTrigger, RangeCalendarGrid, RangeCalendarGridBody, RangeCalendarGridHead, RangeCalendarGridRow, RangeCalendarHeadCell, RangeCalendarNextButton, RangeCalendarPrevButton } from "."

const props = defineProps<RangeCalendarRootProps & { class?: HTMLAttributes["class"] }>()

const emits = defineEmits<RangeCalendarRootEmits>()

const delegatedProps = reactiveOmit(props, "class")

const forwarded = useForwardPropsEmits(delegatedProps, emits)

// One title per month ("Mei 2026", "Juni 2026") instead of a joined "Mei - Juni 2026".
const monthTitle = (month: DateValue, locale: string) =>
  new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month.toDate(getLocalTimeZone()))
</script>

<template>
  <RangeCalendarRoot
    v-slot="{ grid, weekDays, locale }"
    data-slot="range-calendar"
    :class="cn('p-3', props.class)"
    v-bind="forwarded"
  >
    <div class="flex flex-col gap-y-4 sm:flex-row sm:gap-x-4 sm:gap-y-0">
      <div v-for="(month, i) in grid" :key="month.value.toString()" class="flex flex-col gap-4">
        <div data-slot="range-calendar-header" class="relative flex h-7 items-center justify-center pt-1">
          <RangeCalendarPrevButton v-if="i === 0" />
          <span data-slot="range-calendar-heading" class="text-sm font-medium capitalize">{{ monthTitle(month.value, locale) }}</span>
          <RangeCalendarNextButton v-if="i === grid.length - 1" />
        </div>
      <RangeCalendarGrid>
        <RangeCalendarGridHead>
          <RangeCalendarGridRow>
            <RangeCalendarHeadCell
              v-for="day in weekDays" :key="day"
            >
              {{ day }}
            </RangeCalendarHeadCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridHead>
        <RangeCalendarGridBody>
          <RangeCalendarGridRow v-for="(weekDates, index) in month.rows" :key="`weekDate-${index}`" class="mt-2 w-full">
            <RangeCalendarCell
              v-for="weekDate in weekDates"
              :key="weekDate.toString()"
              :date="weekDate"
            >
              <RangeCalendarCellTrigger
                :day="weekDate"
                :month="month.value"
              />
            </RangeCalendarCell>
          </RangeCalendarGridRow>
        </RangeCalendarGridBody>
      </RangeCalendarGrid>
      </div>
    </div>
  </RangeCalendarRoot>
</template>
