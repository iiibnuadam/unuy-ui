<script setup lang="ts">
import type { PrimitiveProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import type { BadgeVariants } from "."
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { Primitive } from "reka-ui"
import { badgeVariants } from "."

const props = defineProps<PrimitiveProps & {
  variant?: BadgeVariants["variant"]
  /** `sm` 18px · `default` 28px · `lg` 38px */
  size?: BadgeVariants["size"]
  /** `rounded` (6px) or `pill` */
  shape?: BadgeVariants["shape"]
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class", "variant", "size", "shape")
</script>

<template>
  <Primitive
    data-slot="badge"
    :class="cn(badgeVariants({ variant, size, shape }), props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </Primitive>
</template>
