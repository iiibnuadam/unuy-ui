<script setup lang="ts">
import type { Component } from "vue"
import { Ellipsis } from "@lucide/vue"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface RowAction {
  label: string
  icon?: Component
  /** `destructive` renders in red and is separated from the rest. */
  variant?: "default" | "destructive"
  disabled?: boolean
  onSelect: () => void
}

defineProps<{
  actions: RowAction[]
  label?: string
  disabled?: boolean
  align?: "start" | "center" | "end"
}>()
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon-sm" :disabled="disabled" :aria-label="label ?? 'Aksi'">
        <Ellipsis />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent :align="align ?? 'end'" class="min-w-40">
      <template v-for="(action, i) in actions" :key="action.label">
        <DropdownMenuSeparator v-if="action.variant === 'destructive' && i > 0" />
        <DropdownMenuItem
          :variant="action.variant"
          :disabled="action.disabled"
          @select="action.onSelect()"
        >
          <component :is="action.icon" v-if="action.icon" />
          {{ action.label }}
        </DropdownMenuItem>
      </template>
      <slot />
    </DropdownMenuContent>
  </DropdownMenu>
</template>
