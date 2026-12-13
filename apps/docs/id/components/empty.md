<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Empty

Primitif untuk keadaan kosong yang bisa disusun bebas. Versi siap pakai: [`EmptyState`](./empty-state).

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@unuy/vue/empty'
```

Komponen: `UiEmpty`, `UiEmptyContent`, `UiEmptyDescription`, `UiEmptyHeader`, `UiEmptyMedia`, `UiEmptyTitle`

API lengkap (props, events, slots) sama dengan [shadcn-vue Empty](https://www.shadcn-vue.com/docs/components/empty); style sudah memakai token UNU.
