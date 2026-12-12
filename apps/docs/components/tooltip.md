<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Tooltip

Keterangan singkat saat hover/fokus. Wajib untuk tombol ikon.

<script setup>
import { Pencil } from '@lucide/vue'
</script>

<Demo center>
<UiTooltipProvider>
  <UiTooltip>
    <UiTooltipTrigger as-child><UiButton variant="outline" size="icon" aria-label="Ubah"><Pencil /></UiButton></UiTooltipTrigger>
    <UiTooltipContent>Ubah data</UiTooltipContent>
  </UiTooltip>
</UiTooltipProvider>
</Demo>

```vue
<script setup lang="ts">
import { Pencil } from '@lucide/vue'
</script>

<template>
<UiTooltipProvider>
  <UiTooltip>
    <UiTooltipTrigger as-child><UiButton variant="outline" size="icon" aria-label="Ubah"><Pencil /></UiButton></UiTooltipTrigger>
    <UiTooltipContent>Ubah data</UiTooltipContent>
  </UiTooltip>
</UiTooltipProvider>
</template>
```

Pasang `TooltipProvider` sekali di root aplikasi (AppShell sudah memasangnya).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@unuy/vue/tooltip'
```

Komponen: `UiTooltip`, `UiTooltipContent`, `UiTooltipProvider`, `UiTooltipTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Tooltip](https://www.shadcn-vue.com/docs/components/tooltip); style sudah memakai token UNU.
