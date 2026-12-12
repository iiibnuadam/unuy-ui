<script setup lang="ts">
import type { TabsTriggerProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsTrigger, useForwardProps } from "reka-ui"
import { computed, inject } from "vue"
import { tabsTriggerVariants, tabsVariantKey } from "./variants"

const props = defineProps<TabsTriggerProps & {
  /** Small count badge after the label (e.g. unread items). */
  count?: number | string
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class", "count")
const forwardedProps = useForwardProps(delegatedProps)
const ctx = inject(tabsVariantKey, undefined)
const variant = computed(() => ctx?.value.variant ?? "segment")
const grow = computed(() => ctx?.value.fill || variant.value === "segment")
</script>

<template>
  <TabsTrigger
    data-slot="tabs-trigger"
    :class="cn(tabsTriggerVariants({ variant }), grow && 'flex-1', props.class)"
    v-bind="forwardedProps"
  >
    <slot />
    <span
      v-if="count !== undefined"
      class="bg-accent text-accent-foreground in-data-[state=active]:bg-background/20 rounded-full px-1.5 text-[10px] leading-4 font-semibold tabular-nums"
      :class="variant === 'pills' && 'in-data-[state=active]:text-primary-foreground'"
    >{{ count }}</span>
  </TabsTrigger>
</template>
