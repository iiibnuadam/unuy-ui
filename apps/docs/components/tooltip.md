<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Tooltip

A short hint on hover/focus. Required for icon buttons.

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

Mount `TooltipProvider` once at the app root (AppShell already does).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@unuy/vue/tooltip'
```

Components: `UiTooltip`, `UiTooltipContent`, `UiTooltipProvider`, `UiTooltipTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Tooltip](https://www.shadcn-vue.com/docs/components/tooltip); styles already use the UNU tokens.
