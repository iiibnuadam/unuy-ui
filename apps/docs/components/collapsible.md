<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Collapsible

A single section that opens and closes.

<script setup>
import { ChevronsUpDown } from '@lucide/vue'
</script>

<Demo>
<UiCollapsible class="w-full max-w-sm space-y-2">
  <div class="flex items-center justify-between">
    <p class="text-sm font-medium">3 dokumen persyaratan</p>
    <UiCollapsibleTrigger as-child><UiButton variant="ghost" size="icon-sm" aria-label="Buka"><ChevronsUpDown /></UiButton></UiCollapsibleTrigger>
  </div>
  <div class="rounded-md border px-4 py-2 text-sm">Ijazah SMA</div>
  <UiCollapsibleContent class="space-y-2">
    <div class="rounded-md border px-4 py-2 text-sm">Kartu Keluarga</div>
    <div class="rounded-md border px-4 py-2 text-sm">Pas foto 3x4</div>
  </UiCollapsibleContent>
</UiCollapsible>
</Demo>

```vue
<script setup lang="ts">
import { ChevronsUpDown } from '@lucide/vue'
</script>

<template>
<UiCollapsible class="w-full max-w-sm space-y-2">
  <div class="flex items-center justify-between">
    <p class="text-sm font-medium">3 dokumen persyaratan</p>
    <UiCollapsibleTrigger as-child><UiButton variant="ghost" size="icon-sm" aria-label="Buka"><ChevronsUpDown /></UiButton></UiCollapsibleTrigger>
  </div>
  <div class="rounded-md border px-4 py-2 text-sm">Ijazah SMA</div>
  <UiCollapsibleContent class="space-y-2">
    <div class="rounded-md border px-4 py-2 text-sm">Kartu Keluarga</div>
    <div class="rounded-md border px-4 py-2 text-sm">Pas foto 3x4</div>
  </UiCollapsibleContent>
</UiCollapsible>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@unuy/vue/collapsible'
```

Components: `UiCollapsible`, `UiCollapsibleContent`, `UiCollapsibleTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Collapsible](https://www.shadcn-vue.com/docs/components/collapsible); styles already use the UNU tokens.
