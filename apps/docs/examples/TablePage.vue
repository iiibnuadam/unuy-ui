<script setup lang="ts">
// Template: data table page with status tiles as quick filters, a filter toolbar and a selectable
// table (SIAKAD "Status Semester"). Nuxt: app/pages/dashboard/<x>/index.vue.
// Replace the in-memory `rows` with your composable (useXList) and send the filters to the API.
import type { TableStat } from '@unuy/vue/blocks/table'
import type { ColumnDef } from '@unuy/vue/data-table'
import { Award, Sparkles, Upload } from '@lucide/vue'
import { Badge, Button, toast } from '@unuy/vue'
import { computed, h, ref } from 'vue'

interface Row { id: number, nim: string, name: string, note?: string, prodi: string, year: number, status: 'active' | 'inactive' | 'pending', semester?: number, spp?: 'paid' }

const names = ['Ahmad Fadillah Ramadhan', 'Siti Nur Aisyah Rahmawati Putri', 'Muhammad Rizky Alfarizi Pratama', 'Nabila Khairunnisa Azzahra', 'Dimas Arya Saputra Wijaya', 'Intan Permata Sari']
const rows = ref<Row[]>(Array.from({ length: 43 }, (_, i) => ({
  id: i + 1,
  nim: `24010100${String(27 + i).padStart(2, '0')}`,
  name: names[i % names.length]!,
  note: i % 3 === 1 ? 'Isian belum diperbarui' : undefined,
  prodi: i % 4 === 0 ? 'Program Studi Manajemen' : 'Program Studi S1 Akuntansi',
  year: 2025,
  status: i % 9 === 0 ? 'inactive' : i % 5 === 0 ? 'active' : 'pending',
  semester: i % 3 === 1 ? undefined : 1,
  spp: i % 9 === 0 ? 'paid' : undefined,
})))

// --- filters: a status tile, the selects and the search all narrow the same list
const tile = ref<string>()
const prodi = ref('all')
const search = ref('')
const selection = ref({})
const filtered = computed(() => rows.value.filter(r =>
  (!tile.value || (tile.value === 'empty' ? !r.semester : tile.value === 'stale' ? !!r.note : r.status === tile.value))
  && (prodi.value === 'all' || r.prodi === prodi.value)
  && `${r.nim} ${r.name}`.toLowerCase().includes(search.value.toLowerCase())))

const count = (f: (r: Row) => boolean) => rows.value.filter(f).length
const stats = computed<TableStat[]>(() => [
  { key: 'active', label: 'Status Aktif', value: count(r => r.status === 'active'), hint: 'KRS disetujui / terkunci', tone: 'success' },
  { key: 'inactive', label: 'Status Non-Aktif', value: count(r => r.status === 'inactive'), hint: 'Belum aktif' },
  { key: 'leave', label: 'Status Cuti', value: 0, hint: 'Cuti tercatat', tone: 'warning' },
  { key: 'pending', label: 'Belum di-generate', value: count(r => r.status === 'pending'), hint: 'Belum ada catatan', tone: 'info' },
  { key: 'empty', label: 'Perlu diisi', value: count(r => !r.semester), hint: 'Semester ke- kosong', tone: 'info' },
  { key: 'stale', label: 'Isian belum diperbarui', value: count(r => !!r.note), hint: 'Isian periode lama', tone: 'destructive' },
])

const STATUS = {
  active: { label: 'Aktif', variant: 'success' },
  inactive: { label: 'Non-Aktif', variant: 'secondary' },
  pending: { label: 'Belum di-generate', variant: 'info' },
} as const

const columns: ColumnDef<Row>[] = [
  { accessorKey: 'nim', header: 'NIM', cell: ({ row }) => h('span', { class: 'text-primary font-mono font-semibold' }, row.original.nim) },
  { accessorKey: 'name', header: 'Nama Mahasiswa', cell: ({ row }) => h('div', [
    h('p', { class: 'font-semibold' }, row.original.name),
    row.original.note ? h('p', { class: 'text-warning-foreground text-xs' }, row.original.note) : null,
  ]) },
  { accessorKey: 'prodi', header: 'Program Studi' },
  { accessorKey: 'year', header: 'Angkatan' },
  { accessorKey: 'status', header: 'Status', cell: ({ row }) => h(Badge, { variant: STATUS[row.original.status].variant, size: 'sm' }, () => STATUS[row.original.status].label) },
  { accessorKey: 'semester', header: 'Semester Ke-', cell: ({ row }) => row.original.semester ?? h(Badge, { variant: 'warning', size: 'sm' }, () => 'Perlu diisi') },
  { accessorKey: 'spp', header: 'Status SPP', cell: ({ row }) => row.original.spp ? h(Badge, { variant: 'success', size: 'sm' }, () => 'Lunas') : '–' },
  { id: 'actions', header: 'Aksi', enableSorting: false, cell: ({ row }) => h(Button, { variant: 'outline', size: 'sm', onClick: () => toast.info(`Ubah ${row.original.name}`) }, () => 'Ubah') },
]
</script>

<template>
  <UiPageHeader title="Status Semester" description="Siapkan status semester, semester ke-, IPS acuan, dan status SPP mahasiswa sebelum masa KRS dibuka." :icon="Award">
    <template #actions>
      <UiSelect default-value="2025-2">
        <UiSelectTrigger class="w-56"><UiSelectValue /></UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="2025-2">Semester Genap 2025 (Aktif)</UiSelectItem>
          <UiSelectItem value="2025-1">Semester Ganjil 2025</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
      <UiButton variant="outline"><Upload /> Impor</UiButton>
      <UiButton @click="toast.success('Status semester di-generate')"><Sparkles /> Generate</UiButton>
    </template>
  </UiPageHeader>

  <div class="space-y-4">
    <UiTableStats v-model="tile" :items="stats" selectable />

    <UiTableToolbar v-model:search="search" search-placeholder="Cari berdasarkan NIM atau nama...">
      <UiSelect v-model="prodi">
        <UiSelectTrigger class="w-56"><UiSelectValue /></UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="all">Semua Program Studi</UiSelectItem>
          <UiSelectItem value="Program Studi S1 Akuntansi">S1 Akuntansi</UiSelectItem>
          <UiSelectItem value="Program Studi Manajemen">Manajemen</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
      <UiButton variant="outline" :aria-pressed="tile === 'empty'" :class="tile === 'empty' && 'border-primary text-primary'" @click="tile = tile === 'empty' ? undefined : 'empty'">Perlu diisi</UiButton>
      <UiButton variant="outline" :aria-pressed="tile === 'stale'" :class="tile === 'stale' && 'border-primary text-primary'" @click="tile = tile === 'stale' ? undefined : 'stale'">Isian belum diperbarui</UiButton>
    </UiTableToolbar>

    <UiDataTable
      v-model:selection="selection"
      :columns="columns"
      :data="filtered"
      row-key="id"
      selectable
      :page-size="10"
      :page-size-options="[10, 25, 50]"
      :search-active="!!search || prodi !== 'all' || !!tile"
    />
  </div>
</template>
