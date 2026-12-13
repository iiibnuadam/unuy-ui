# Data Table

A TanStack table with every state a data page needs: a skeleton while loading, an error + "Try again", empty state vs nothing found for a search, the record count, pagination and sorting. Empty states show the standard illustrations.

<script setup>
import { h, ref, computed } from 'vue'
import { Badge, RowActions } from '@unuy/vue'
import { Pencil, Trash2 } from '@lucide/vue'

const all = Array.from({ length: 23 }, (_, i) => ({ nim: `22010${String(i + 1).padStart(3, '0')}`, name: ['Ahmad Fauzi', 'Siti Nurhaliza', 'Rizky Pratama', 'Dewi Lestari'][i % 4], prodi: ['Informatika', 'Akuntansi', 'Manajemen'][i % 3], active: i % 5 !== 0 }))
const search = ref('')
const loading = ref(false)
const page = ref(1)
const rows = computed(() => all.filter(r => r.name.toLowerCase().includes(search.value.toLowerCase())))
const selection = ref({})
const visibility = ref({})
const wide = Array.from({ length: 12 }, (_, i) => ({ nim: `22010${String(i + 1).padStart(3, '0')}`, name: ['Ahmad Fauzi', 'Siti Nurhaliza', 'Rizky Pratama', 'Dewi Lestari'][i % 4], prodi: ['Informatika', 'Akuntansi', 'Manajemen'][i % 3], angkatan: 2020 + (i % 5), email: `mhs${i + 1}@student.unu-jogja.ac.id`, hp: `0812-3456-${String(7000 + i)}`, alamat: ['Sleman', 'Bantul', 'Kota Yogyakarta', 'Kulon Progo'][i % 4], ipk: (2.8 + (i % 12) / 10).toFixed(2), sks: 100 + i * 3 }))
const wideColumns = [
  { accessorKey: 'nim', header: 'NIM', size: 110 },
  { accessorKey: 'name', header: 'Nama', size: 170 },
  { accessorKey: 'prodi', header: 'Program Studi', size: 160 },
  { accessorKey: 'angkatan', header: 'Angkatan', size: 110 },
  { accessorKey: 'email', header: 'Email', size: 280 },
  { accessorKey: 'hp', header: 'No. HP', size: 160 },
  { accessorKey: 'alamat', header: 'Alamat', size: 180 },
  { accessorKey: 'ipk', header: 'IPK', size: 90 },
  { accessorKey: 'sks', header: 'SKS', size: 90 },
  { id: 'actions', header: '', size: 56, enableSorting: false, cell: () => h(RowActions, { actions: [{ label: 'Ubah', icon: Pencil, onSelect: () => {} }] }) },
]
const columns = [
  { accessorKey: 'nim', header: 'NIM' },
  { accessorKey: 'name', header: 'Nama' },
  { accessorKey: 'prodi', header: 'Program Studi' },
  { accessorKey: 'active', header: 'Status', cell: ({ row }) => h(Badge, { variant: row.original.active ? 'success' : 'secondary' }, () => row.original.active ? 'Aktif' : 'Cuti') },
  { id: 'actions', header: '', enableSorting: false, cell: () => h(RowActions, { actions: [{ label: 'Ubah', icon: Pencil, onSelect: () => {} }, { label: 'Hapus', icon: Trash2, variant: 'destructive', onSelect: () => {} }] }) },
]
</script>

<Demo>
  <div class="w-full space-y-3">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <UiButton variant="outline" size="sm" @click="loading = !loading">Toggle loading</UiButton>
      <UiSearchInput v-model="search" @update:model-value="page = 1" />
    </div>
    <UiDataTable v-model:page="page" :columns="columns" :data="rows" :loading="loading" :search-active="!!search" :page-size="5" />
  </div>
</Demo>

## Frozen columns, row selection, fixed height

Scroll the table sideways: the NIM and Name columns stay on the left and the action column stays on the right. The header stays visible while scrolling down (`max-height`).

<Demo>
  <div class="w-full space-y-3">
    <div class="flex flex-wrap items-center gap-2 text-sm">
      <UiButton variant="outline" size="sm" @click="visibility = { ...visibility, email: visibility.email === false }">{{ visibility.email === false ? 'Tampilkan' : 'Sembunyikan' }} kolom Email</UiButton>
      <span class="text-muted-foreground">Dipilih: {{ wide.filter(r => selection[r.nim]).map(r => r.name).join(', ') || '—' }}</span>
    </div>
    <UiDataTable
      v-model:selection="selection"
      v-model:column-visibility="visibility"
      :columns="wideColumns"
      :data="wide"
      :pin="{ left: ['nim', 'name'], right: ['actions'] }"
      selectable
      row-key="nim"
      max-height="320px"
      :page-size="12"
      striped
    />
  </div>
</Demo>

```vue
<UiDataTable
  v-model:selection="selection"
  v-model:column-visibility="visibility"
  :columns="columns"
  :data="rows"
  :pin="{ left: ['nim', 'name'], right: ['actions'] }"
  selectable
  row-key="nim"
  max-height="420px"
  striped
/>
```

- `pin.left` / `pin.right`: column ids (`accessorKey` or `id`). Give frozen columns a `size` so they line up: `{ accessorKey: 'nim', header: 'NIM', size: 110 }`.
- `selectable` adds a checkbox column on the far left (frozen automatically). Get the selected rows with `rows.filter(r => selection.value[r.nim])`.
- `dense` for tight rows, `striped` for zebra rows.

## Client-side (small data)

```vue
<script setup lang="ts">
import type { ColumnDef } from '@unuy/vue/data-table'
import { Badge } from '@unuy/vue/badge'

interface Student { nim: string, name: string, active: boolean }

const columns: ColumnDef<Student>[] = [
  { accessorKey: 'nim', header: 'NIM' },
  { accessorKey: 'name', header: 'Nama' },
  { accessorKey: 'active', header: 'Status',
    cell: ({ row }) => h(Badge, { variant: row.original.active ? 'success' : 'secondary' }, () => row.original.active ? 'Aktif' : 'Cuti') },
]
</script>

<template>
  <UiDataTable :columns="columns" :data="students" :loading="pending" :search-active="!!search" />
</template>
```

## Server-side (pagination from the API)

```vue
<script setup lang="ts">
const page = ref(1)
const search = ref('')
const q = refDebounced(search, 300)
const { data, pending, error, refresh } = await useFetch('/api/students', {
  query: { page, search: q, per_page: 10 },
})
</script>

<template>
  <UiDataTable
    v-model:page="page"
    manual
    :total="data?.total"
    :page-size="10"
    :columns="columns"
    :data="data?.items ?? []"
    :loading="pending"
    :error="error?.message"
    :search-active="!!q"
    empty-title="Belum Ada Data Mahasiswa"
    @retry="refresh"
  />
</template>
```

## Props

| Prop | Type | Default |
|---|---|---|
| `columns` | `ColumnDef<T>[]` (TanStack) | — |
| `data` | `T[]` | — |
| `loading` | `boolean` | `false` |
| `error` | `string \| null` — shows the error + a retry button (emits `retry`) | — |
| `manual` | `boolean` — pagination & sorting on the server | `false` |
| `total` | `number` — required with `manual` | — |
| `v-model:page-size` | `number` | `10` |
| `pageSizeOptions` | `number[]` — rows-per-page select in the footer, e.g. `[10, 25, 50]` | — |
| `v-model:page` | `number` (starts at 1) | `1` |
| `v-model:sorting` | `SortingState` | `[]` |
| `searchActive` | `boolean` — an empty result means "not found" | `false` |
| `emptyTitle` / `emptyDescription` | `string` | built-in text |
| `hideFooter` | `boolean` — hides the count & pagination | `false` |
| `pin` | `{ left?: string[], right?: string[] }` — frozen columns | — |
| `selectable` | `boolean` — checkbox column | `false` |
| `rowKey` | `keyof T` — row id for `selection` | index |
| `v-model:selection` | `Record<string, boolean>` | `{}` |
| `v-model:column-visibility` | `Record<string, boolean>` (`false` = hidden) | `{}` |
| `maxHeight` | `string` — scroll area, sticky header | — |
| `dense` / `striped` | `boolean` | `false` |
| `rowClass` | `(row) => class` — a class per row, e.g. to highlight rows with errors when reviewing an import | — |

Emits `row-click(row)`: a row click (not fired by buttons/links inside it). Footer: "Menampilkan 1–10 dari N data" (showing 1–10 of N).

Slot `empty`: buttons in the empty state. Columns without sorting: `enableSorting: false`. Column width: `size: 80`.
