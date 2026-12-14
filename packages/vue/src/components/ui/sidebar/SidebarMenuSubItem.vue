<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <li
    data-slot="sidebar-menu-sub-item"
    data-sidebar="menu-sub-item"
    :class="cn(
      'group/menu-sub-item relative',
      // 6px dot centred on the tree line (whole pixels, so it never looks off by half a pixel); green when its link is active.
      'before:bg-muted-foreground/40 before:absolute before:top-[calc(50%-3px)] before:-left-[11px] before:size-1.5 before:rounded-full has-[[data-active=true]]:before:bg-primary',
      props.class,
    )"
  >
    <slot />
  </li>
</template>
