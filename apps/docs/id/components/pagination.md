<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Pagination

Navigasi halaman. `DataTable` sudah memakainya; pakai langsung hanya untuk daftar non-tabel.

<script setup>
import { ref } from 'vue'
const page = ref(2)
</script>

<Demo>
<UiPagination v-slot="{ page: current }" v-model:page="page" :total="120" :items-per-page="10" :sibling-count="1" show-edges>
  <UiPaginationContent v-slot="{ items }">
    <UiPaginationPrevious />
    <template v-for="(item, i) in items" :key="i">
      <UiPaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === current">{{ item.value }}</UiPaginationItem>
      <UiPaginationEllipsis v-else :index="i" />
    </template>
    <UiPaginationNext />
  </UiPaginationContent>
</UiPagination>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const page = ref(2)
</script>

<template>
<UiPagination v-slot="{ page: current }" v-model:page="page" :total="120" :items-per-page="10" :sibling-count="1" show-edges>
  <UiPaginationContent v-slot="{ items }">
    <UiPaginationPrevious />
    <template v-for="(item, i) in items" :key="i">
      <UiPaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === current">{{ item.value }}</UiPaginationItem>
      <UiPaginationEllipsis v-else :index="i" />
    </template>
    <UiPaginationNext />
  </UiPaginationContent>
</UiPagination>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from '@unuy/vue/pagination'
```

Komponen: `UiPagination`, `UiPaginationContent`, `UiPaginationEllipsis`, `UiPaginationFirst`, `UiPaginationItem`, `UiPaginationLast`, `UiPaginationNext`, `UiPaginationPrevious`

API lengkap (props, events, slots) sama dengan [shadcn-vue Pagination](https://www.shadcn-vue.com/docs/components/pagination); style sudah memakai token UNU.
