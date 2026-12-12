<script setup lang="ts">
import type { SwitchRootEmits, SwitchRootProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { Check, X } from "@lucide/vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import {
  SwitchRoot,
  SwitchThumb,
  useForwardPropsEmits,
} from "reka-ui"

const props = withDefaults(defineProps<SwitchRootProps & {
  /** `default` 44×24 (Preline), `sm` 32×18. */
  size?: "default" | "sm"
  /** Show ✕ / ✓ inside the switch. */
  icons?: boolean
  class?: HTMLAttributes["class"]
}>(), { size: "default" })

const emits = defineEmits<SwitchRootEmits>()

const delegatedProps = reactiveOmit(props, "class", "size", "icons")

const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SwitchRoot
    v-slot="slotProps"
    data-slot="switch"
    :data-size="size"
    v-bind="forwarded"
    :class="cn(
      'peer group/switch data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 relative inline-flex shrink-0 items-center rounded-full border border-transparent transition-all outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50',
      size === 'sm' ? 'h-[1.15rem] w-8' : 'h-6 w-11 px-0.5',
      props.class,
    )"
  >
    <template v-if="icons && size !== 'sm'">
      <X class="text-primary-foreground/80 absolute left-1.5 size-3 opacity-0 transition-opacity group-data-[state=checked]/switch:opacity-100" stroke-width="2.5" aria-hidden="true" />
      <Check class="text-muted-foreground absolute right-1.5 size-3 transition-opacity group-data-[state=checked]/switch:opacity-0" stroke-width="2.5" aria-hidden="true" />
    </template>
    <SwitchThumb
      data-slot="switch-thumb"
      :class="cn(
        'bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none relative z-[1] flex items-center justify-center rounded-full shadow-sm ring-0 transition-transform data-[state=unchecked]:translate-x-0',
        size === 'sm' ? 'size-4 data-[state=checked]:translate-x-[calc(100%-2px)]' : 'size-5 data-[state=checked]:translate-x-5',
      )"
    >
      <slot name="thumb" v-bind="slotProps">
        <template v-if="icons && size !== 'sm'">
          <Check v-if="slotProps.modelValue" class="text-primary size-3" stroke-width="2.5" aria-hidden="true" />
          <X v-else class="text-muted-foreground size-3" stroke-width="2.5" aria-hidden="true" />
        </template>
      </slot>
    </SwitchThumb>
  </SwitchRoot>
</template>
