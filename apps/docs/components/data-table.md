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

## Freeze kolom, pilih baris, tinggi tetap

Geser tabel ke samping: kolom NIM dan Nama tetap di kiri, kolom aksi tetap di kanan. Header tetap terlihat saat scroll ke bawah (`max-height`).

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

- `pin.left` / `pin.right`: id kolom (`accessorKey` atau `id`). Beri `size` di kolom yang di-freeze agar posisinya pas: `{ accessorKey: 'nim', header: 'NIM', size: 110 }`.
- `selectable` menambah kolom checkbox di paling kiri (otomatis ikut freeze). Ambil baris terpilih: `rows.filter(r => selection.value[r.nim])`.
- `dense` untuk baris rapat, `striped` untuk baris belang.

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
| `v-model:page-size` | `number` | `10` |
| `pageSizeOptions` | `number[]` — select baris per halaman di footer, mis. `[10, 25, 50]` | — |
| `v-model:page` | `number` (mulai 1) | `1` |
| `v-model:sorting` | `SortingState` | `[]` |
| `searchActive` | `boolean` — hasil kosong = "tidak ditemukan" | `false` |
| `emptyTitle` / `emptyDescription` | `string` | teks bawaan |
| `hideFooter` | `boolean` — sembunyikan total & pagination | `false` |
| `pin` | `{ left?: string[], right?: string[] }` — freeze kolom | — |
| `selectable` | `boolean` — kolom checkbox | `false` |
| `rowKey` | `keyof T` — id baris untuk `selection` | index |
| `v-model:selection` | `Record<string, boolean>` | `{}` |
| `v-model:column-visibility` | `Record<string, boolean>` (`false` = sembunyi) | `{}` |
| `maxHeight` | `string` — area scroll, header sticky | — |
| `dense` / `striped` | `boolean` | `false` |
| `rowClass` | `(row) => class` — kelas per baris, mis. sorot baris error saat review import | — |

Emit `row-click(row)`: klik baris (tidak terpicu dari tombol/link di dalamnya). Footer: "Menampilkan 1–10 dari N data".

Slot `empty`: tombol di empty state. Kolom tanpa sorting: `enableSorting: false`. Lebar kolom: `size: 80`.
