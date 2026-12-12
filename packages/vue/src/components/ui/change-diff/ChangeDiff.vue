<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { CircleCheck, CircleX } from "@lucide/vue"
import { cn } from "cn"

export interface Change {
  field: string
  before?: string | number | boolean | null
  after?: string | number | boolean | null
}

const props = withDefaults(defineProps<{
  changes: Change[]
  beforeLabel?: string
  afterLabel?: string
  /** Shown for empty values. */
  emptyText?: string
  class?: HTMLAttributes["class"]
}>(), { beforeLabel: "Sebelum", afterLabel: "Sesudah", emptyText: "—" })

const show = (v: Change["before"]) => v === null || v === undefined || v === "" ? props.emptyText : String(v)
</script>

<template>
  <div data-slot="change-diff" :class="cn('overflow-hidden rounded-lg border text-sm', props.class)">
    <table class="w-full table-fixed">
      <thead class="text-muted-foreground bg-muted/50 text-xs font-medium uppercase">
        <tr>
          <th class="w-1/4 px-3 py-2 text-start font-medium"><span class="sr-only">Field</span></th>
          <th class="px-3 py-2 text-start font-medium">{{ beforeLabel }}</th>
          <th class="px-3 py-2 text-start font-medium">{{ afterLabel }}</th>
        </tr>
      </thead>
      <tbody class="divide-y">
        <tr v-for="c in changes" :key="c.field" class="align-top">
          <th scope="row" class="text-muted-foreground px-3 py-2 text-start text-xs font-medium">{{ c.field }}</th>
          <td class="bg-destructive/5 text-destructive px-3 py-2 break-words">
            <span class="flex gap-1.5"><CircleX class="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />{{ show(c.before) }}</span>
          </td>
          <td class="bg-success/5 text-success px-3 py-2 break-words">
            <span class="flex gap-1.5"><CircleCheck class="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />{{ show(c.after) }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
