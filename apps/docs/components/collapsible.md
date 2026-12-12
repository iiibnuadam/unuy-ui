<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Collapsible

Satu bagian yang bisa dibuka-tutup.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@unuy/vue/collapsible'
```

Komponen: `UiCollapsible`, `UiCollapsibleContent`, `UiCollapsibleTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Collapsible](https://www.shadcn-vue.com/docs/components/collapsible); style sudah memakai token UNU.
