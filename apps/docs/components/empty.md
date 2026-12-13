<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Empty

Primitives for an empty state you compose yourself. The ready-made version: [`EmptyState`](./empty-state).

<script setup>
import { Inbox } from '@lucide/vue'
</script>

<Demo>
<UiEmpty class="w-full border">
  <UiEmptyHeader>
    <UiEmptyMedia variant="icon"><Inbox /></UiEmptyMedia>
    <UiEmptyTitle>Belum ada pengumuman</UiEmptyTitle>
    <UiEmptyDescription>Pengumuman baru akan muncul di sini.</UiEmptyDescription>
  </UiEmptyHeader>
  <UiEmptyContent><UiButton size="sm">Buat pengumuman</UiButton></UiEmptyContent>
</UiEmpty>
</Demo>

```vue
<script setup lang="ts">
import { Inbox } from '@lucide/vue'
</script>

<template>
<UiEmpty class="w-full border">
  <UiEmptyHeader>
    <UiEmptyMedia variant="icon"><Inbox /></UiEmptyMedia>
    <UiEmptyTitle>Belum ada pengumuman</UiEmptyTitle>
    <UiEmptyDescription>Pengumuman baru akan muncul di sini.</UiEmptyDescription>
  </UiEmptyHeader>
  <UiEmptyContent><UiButton size="sm">Buat pengumuman</UiButton></UiEmptyContent>
</UiEmpty>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@unuy/vue/empty'
```

Components: `UiEmpty`, `UiEmptyContent`, `UiEmptyDescription`, `UiEmptyHeader`, `UiEmptyMedia`, `UiEmptyTitle`

The full API (props, events, slots) is the same as [shadcn-vue Empty](https://www.shadcn-vue.com/docs/components/empty); styles already use the UNU tokens.
