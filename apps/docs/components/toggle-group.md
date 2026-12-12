<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Toggle Group

Sekumpulan toggle; `type="single"` untuk pilih satu (mis. tampilan tabel/kartu).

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { ToggleGroup, ToggleGroupItem } from '@unuy/vue/toggle-group'
```

Komponen: `UiToggleGroup`, `UiToggleGroupItem`

API lengkap (props, events, slots) sama dengan [shadcn-vue Toggle Group](https://www.shadcn-vue.com/docs/components/toggle-group); style sudah memakai token UNU.
