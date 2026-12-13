# Table

A data table page in the SIAKAD style: status tiles that double as quick filters, a filter toolbar with search on the right, and a [`DataTable`](/components/data-table) in a white card (grey header, uppercase column names, pagination inside the card).

<Demo src="/preview/table" :height="860" />

```vue
<script setup lang="ts">
import type { TableStat } from '@unuy/vue/blocks/table'

const tile = ref<string>()
const prodi = ref('all')
const search = ref('')
const stats: TableStat[] = [
  { key: 'active', label: 'Status Aktif', value: 12, hint: 'KRS disetujui / terkunci', tone: 'success' },
  { key: 'inactive', label: 'Status Non-Aktif', value: 13, hint: 'Belum aktif' },
  { key: 'pending', label: 'Belum di-generate', value: 30, hint: 'Belum ada catatan', tone: 'info' },
  { key: 'stale', label: 'Isian belum diperbarui', value: 40, hint: 'Isian periode lama', tone: 'destructive' },
]
</script>

<template>
  <UiPageHeader title="Status Semester" description="…" :icon="Award">
    <template #actions><UiButton><Sparkles /> Generate</UiButton></template>
  </UiPageHeader>
  <div class="space-y-4">
    <UiTableStats v-model="tile" :items="stats" selectable />
    <UiTableToolbar v-model:search="search" search-placeholder="Cari berdasarkan NIM atau nama...">
      <UiSelect v-model="prodi">…</UiSelect>
    </UiTableToolbar>
    <UiDataTable :columns="columns" :data="rows" selectable row-key="id" :search-active="!!search || !!tile" />
  </div>
</template>
```

Send `tile`, `prodi` and `search` to your list query; `DataTable` shows loading, error, empty and "no results" on its own.

## Components

| Component | Main props | Emits |
|---|---|---|
| `TableStats` | `items: { key, label, value, hint?, tone?: 'default' \| 'success' \| 'warning' \| 'info' \| 'destructive' }[]`, `selectable`, `v-model` (active key) | — |
| `TableToolbar` | `v-model:search`, `searchPlaceholder`, `label` (default `"Filter"`, `""` hides it), `debounce` (300 ms), `hideSearch` | — (slot default: filters) |

The table itself is [`DataTable`](/components/data-table); for a plain table without sorting or paging use [`Table`](/components/table).
