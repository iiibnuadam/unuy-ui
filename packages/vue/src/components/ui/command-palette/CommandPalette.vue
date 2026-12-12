<script setup lang="ts">
import type { Component } from "vue"
import { useMagicKeys, whenever } from "@vueuse/core"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"

export interface CommandPaletteItem {
  label: string
  icon?: Component
  shortcut?: string
  /** Extra words to match when searching. */
  keywords?: string[]
  onSelect: () => void
}
export interface CommandPaletteGroup {
  heading: string
  items: CommandPaletteItem[]
}

withDefaults(defineProps<{
  groups: CommandPaletteGroup[]
  placeholder?: string
  /** Register ⌘K / Ctrl+K. */
  hotkey?: boolean
}>(), { placeholder: "Cari menu atau aksi...", hotkey: true })

const open = defineModel<boolean>("open", { default: false })

const keys = useMagicKeys({
  passive: false,
  onEventFired(e) {
    if ((e.metaKey || e.ctrlKey) && e.key === "k" && e.type === "keydown") e.preventDefault()
  },
})
whenever(() => keys["Meta+K"]?.value || keys["Ctrl+K"]?.value, () => { open.value = !open.value })

function run(item: CommandPaletteItem) {
  open.value = false
  item.onSelect()
}
</script>

<template>
  <CommandDialog v-model:open="open">
    <CommandInput :placeholder="placeholder" />
    <CommandList>
      <CommandEmpty>Tidak ada hasil.</CommandEmpty>
      <CommandGroup v-for="group in groups" :key="group.heading" :heading="group.heading">
        <CommandItem
          v-for="item in group.items"
          :key="item.label"
          :value="[item.label, ...(item.keywords ?? [])].join(' ')"
          @select="run(item)"
        >
          <component :is="item.icon" v-if="item.icon" />
          {{ item.label }}
          <CommandShortcut v-if="item.shortcut">{{ item.shortcut }}</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </CommandDialog>
</template>
