<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "cn"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()
</script>

<template>
  <ul
    data-slot="sidebar-menu-sub"
    data-sidebar="menu-badge"
    :class="cn(
      'relative ml-3.5 flex min-w-0 flex-col gap-1 py-1 pl-3.5',
      // Tree line: centre at 20px from the menu edge (button px-3 + half the 16px icon), under the parent icon. Dots in SidebarMenuSubItem sit on it.
      'before:bg-sidebar-border before:absolute before:inset-y-0 before:left-[5px] before:w-0.5 before:rounded-full',
      'group-data-[collapsible=icon]:hidden',
      props.class,
    )"
  >
    <slot />
  </ul>
</template>
