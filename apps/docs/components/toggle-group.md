<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Toggle Group

A set of toggles; `type="single"` picks one (e.g. table/card view).

<script setup>
import { LayoutGrid, List } from '@lucide/vue'
</script>

<Demo center>
<UiToggleGroup type="single" default-value="list" variant="outline">
  <UiToggleGroupItem value="list" aria-label="Daftar"><List /></UiToggleGroupItem>
  <UiToggleGroupItem value="grid" aria-label="Kartu"><LayoutGrid /></UiToggleGroupItem>
</UiToggleGroup>
</Demo>

```vue
<script setup lang="ts">
import { LayoutGrid, List } from '@lucide/vue'
</script>

<template>
<UiToggleGroup type="single" default-value="list" variant="outline">
  <UiToggleGroupItem value="list" aria-label="Daftar"><List /></UiToggleGroupItem>
  <UiToggleGroupItem value="grid" aria-label="Kartu"><LayoutGrid /></UiToggleGroupItem>
</UiToggleGroup>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { ToggleGroup, ToggleGroupItem } from '@unuy/vue/toggle-group'
```

Components: `UiToggleGroup`, `UiToggleGroupItem`

The full API (props, events, slots) is the same as [shadcn-vue Toggle Group](https://www.shadcn-vue.com/docs/components/toggle-group); styles already use the UNU tokens.
