# Data Table

Tabel TanStack dengan semua state halaman data: skeleton saat loading, error + "Coba lagi", empty state vs pencarian tidak ditemukan, total data, pagination, dan sorting.

<script setup>
import { h, ref, computed } from 'vue'
import { Badge, RowActions } from '@unuy/vue'
import { Pencil, Trash2 } from '@lucide/vue'

const all = Array.from({ length: 23 }, (_, i) => ({ nim: `22010${String(i + 1).padStart(3, '0')}`, name: ['Ahmad Fauzi', 'Siti Nurhaliza', 'Rizky Pratama', 'Dewi Lestari'][i % 4], prodi: ['Informatika', 'Akuntansi', 'Manajemen'][i % 3], active: i % 5 !== 0 }))
const search = ref('')
const loading = ref(false)
const page = ref(1)
const rows = computed(() => all.filter(r => r.name.toLowerCase().includes(search.value.toLowerCase())))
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

## Client-side (data kecil)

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

## Server-side (paginasi dari API)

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

| Prop | Tipe | Default |
|---|---|---|
| `columns` | `ColumnDef<T>[]` (TanStack) | — |
| `data` | `T[]` | — |
| `loading` | `boolean` | `false` |
| `error` | `string \| null` — tampilkan error + tombol retry (emit `retry`) | — |
| `manual` | `boolean` — paginasi & sorting di server | `false` |
| `total` | `number` — wajib saat `manual` | — |
| `pageSize` | `number` | `10` |
| `v-model:page` | `number` (mulai 1) | `1` |
| `v-model:sorting` | `SortingState` | `[]` |
| `searchActive` | `boolean` — hasil kosong = "tidak ditemukan" | `false` |
| `emptyTitle` / `emptyDescription` | `string` | teks bawaan |
| `hideFooter` | `boolean` — sembunyikan total & pagination | `false` |

Slot `empty`: tombol di empty state. Kolom tanpa sorting: `enableSorting: false`. Lebar kolom: `size: 80`.
