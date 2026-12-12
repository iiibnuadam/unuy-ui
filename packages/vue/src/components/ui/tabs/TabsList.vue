<script setup lang="ts">
import type { TabsListProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { TabsVariant } from "./variants"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { TabsList } from "reka-ui"
import { computed, provide } from "vue"
import { tabsListVariants, tabsVariantKey } from "./variants"

const props = withDefaults(defineProps<TabsListProps & {
  /** `segment` (gray track), `underline`, `pills` (brand fill), `pills-gray`, `text` (color only). */
  variant?: TabsVariant
  /** Triggers share the full width. */
  fill?: boolean
  class?: HTMLAttributes["class"]
}>(), { variant: "segment" })

const delegatedProps = reactiveOmit(props, "class", "variant", "fill")
provide(tabsVariantKey, computed(() => ({ variant: props.variant, fill: props.fill })))
</script>

<template>
  <TabsList
    data-slot="tabs-list"
    :data-variant="variant"
    v-bind="delegatedProps"
    :class="cn(tabsListVariants({ variant }), fill && 'w-full', props.class)"
  >
    <slot />
  </TabsList>
</template>
