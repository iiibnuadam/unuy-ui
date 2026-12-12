<script setup lang="ts">
import type { Component, HTMLAttributes } from "vue"
import { ChevronRight, File, Folder, FolderOpen } from "@lucide/vue"
import { cn } from "cn"
import { TreeItem, TreeRoot } from "reka-ui"
import { computed } from "vue"
import { Checkbox } from "@/components/ui/checkbox"

export interface TreeNode {
  id: string
  label: string
  icon?: Component
  children?: TreeNode[]
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  items: TreeNode[]
  /** Allow selecting several nodes. */
  multiple?: boolean
  /** Show checkboxes (implies `multiple`); selecting a parent selects its children. */
  checkable?: boolean
  /** Folder/file icons when a node has no `icon`. */
  showIcons?: boolean
  disabled?: boolean
  class?: HTMLAttributes["class"]
}>(), { showIcons: true })

defineEmits<{ select: [node: TreeNode] }>()

/** Selected node ids (array when `multiple`/`checkable`, else one id). */
const selected = defineModel<string | string[]>()
/** Expanded node ids. */
const expanded = defineModel<string[]>("expanded", { default: () => [] })

const byId = computed(() => {
  const map = new Map<string, TreeNode>()
  const walk = (ns: TreeNode[]) => ns.forEach((n) => { map.set(n.id, n); n.children && walk(n.children) })
  walk(props.items)
  return map
})
const isMulti = computed(() => props.multiple || props.checkable)
const value = computed({
  get: () => isMulti.value
    ? ([] as string[]).concat(selected.value ?? []).map(id => byId.value.get(id)).filter(Boolean) as TreeNode[]
    : (typeof selected.value === "string" ? byId.value.get(selected.value) : undefined),
  set: (v: TreeNode | TreeNode[] | undefined) => {
    selected.value = Array.isArray(v) ? v.map(n => n.id) : v?.id
  },
})
</script>

<template>
  <TreeRoot
    v-slot="{ flattenItems }"
    v-model="value as any"
    v-model:expanded="expanded"
    data-slot="tree-view"
    :items="items"
    :get-key="(n: TreeNode) => n.id"
    :multiple="isMulti"
    :propagate-select="checkable"
    :bubble-select="checkable"
    :disabled="disabled"
    :class="cn('text-sm select-none', props.class)"
  >
    <TreeItem
      v-for="item in flattenItems"
      :key="item._id"
      v-slot="{ isExpanded, isSelected, isIndeterminate, handleSelect }"
      v-bind="item.bind"
      :disabled="item.value.disabled"
      :style="{ paddingInlineStart: `${(item.level - 1) * 1.25 + 0.25}rem` }"
      class="hover:bg-muted focus-visible:ring-ring/50 data-[selected]:bg-accent data-[selected]:text-accent-foreground flex h-9 cursor-pointer items-center gap-1.5 rounded-lg pe-2 outline-none focus-visible:ring-3 data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
      :class="checkable && 'data-[selected]:bg-transparent data-[selected]:text-foreground'"
      @select="$emit('select', item.value)"
    >
      <ChevronRight
        v-if="item.hasChildren"
        class="text-muted-foreground size-4 shrink-0 transition-transform"
        :class="isExpanded && 'rotate-90'"
        aria-hidden="true"
      />
      <span v-else class="w-4 shrink-0" />
      <Checkbox
        v-if="checkable"
        :model-value="isIndeterminate ? 'indeterminate' : isSelected"
        tabindex="-1"
        aria-hidden="true"
        @click.stop="handleSelect"
      />
      <slot name="icon" :node="item.value" :expanded="isExpanded">
        <component
          :is="item.value.icon ?? (item.hasChildren ? (isExpanded ? FolderOpen : Folder) : File)"
          v-if="showIcons || item.value.icon"
          class="text-muted-foreground size-4 shrink-0"
          aria-hidden="true"
        />
      </slot>
      <span class="truncate"><slot name="label" :node="item.value">{{ item.value.label }}</slot></span>
    </TreeItem>
  </TreeRoot>
</template>
