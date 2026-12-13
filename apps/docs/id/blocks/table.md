# Table

Halaman tabel data gaya SIAKAD: kotak status yang sekaligus jadi filter cepat, toolbar filter dengan pencarian di kanan, dan [`DataTable`](/id/components/data-table) di kartu putih (header abu-abu, nama kolom huruf besar, pagination di dalam kartu).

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

Kirim `tile`, `prodi`, dan `search` ke query daftar Anda; `DataTable` sudah menangani loading, error, kosong, dan "tidak ditemukan".

## Komponen

| Komponen | Props utama | Emit |
|---|---|---|
| `TableStats` | `items: { key, label, value, hint?, tone?: 'default' \| 'success' \| 'warning' \| 'info' \| 'destructive' }[]`, `selectable`, `v-model` (key aktif) | — |
| `TableToolbar` | `v-model:search`, `searchPlaceholder`, `label` (default `"Filter"`, `""` menyembunyikannya), `debounce` (300 ms), `hideSearch` | — (slot default: filter) |

Tabelnya sendiri [`DataTable`](/id/components/data-table); untuk tabel biasa tanpa sorting atau halaman pakai [`Table`](/id/components/table).
