<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Pagination

Page navigation. `DataTable` already uses it; use it directly only for lists that are not tables.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious } from '@unuy/vue/pagination'
```

Components: `UiPagination`, `UiPaginationContent`, `UiPaginationEllipsis`, `UiPaginationFirst`, `UiPaginationItem`, `UiPaginationLast`, `UiPaginationNext`, `UiPaginationPrevious`

The full API (props, events, slots) is the same as [shadcn-vue Pagination](https://www.shadcn-vue.com/docs/components/pagination); styles already use the UNU tokens.
