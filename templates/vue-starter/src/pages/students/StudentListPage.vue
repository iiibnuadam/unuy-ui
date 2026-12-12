<script setup lang="ts">
// List page pattern: header + filter + search + server-side table + add/edit dialog + delete confirm.
import type { ColumnDef } from '@unuy/vue/data-table'
import type { RowAction } from '@unuy/vue/row-actions'
import type { Student } from '@/types'
import { Eye, GraduationCap, Pencil, Plus, Trash2 } from '@lucide/vue'
import { Badge } from '@unuy/vue/badge'
import { Button } from '@unuy/vue/button'
import { useConfirm } from '@unuy/vue/confirm-dialog'
import { DataTable } from '@unuy/vue/data-table'
import { PageHeader } from '@unuy/vue/page-header'
import { RowActions } from '@unuy/vue/row-actions'
import { SearchInput } from '@unuy/vue/search-input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@unuy/vue/select'
import { toast } from '@unuy/vue/sonner'
import { h, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { studentApi } from '@/api/students'
import StudentFormDialog from '@/components/students/StudentFormDialog.vue'
import { useAsync } from '@/composables/useAsync'
import { PRODI, STUDENT_STATUS } from '@/utils/student'

const router = useRouter()
const confirm = useConfirm()

// --- filters (page resets when a filter changes)
const page = ref(1)
const pageSize = ref(10)
const q = ref('')
const prodi = ref('all')
watch([q, prodi, pageSize], () => (page.value = 1))

const { data, loading, error, refresh } = useAsync(
  () => studentApi.list({ page: page.value, pageSize: pageSize.value, q: q.value, prodi: prodi.value === 'all' ? '' : prodi.value }),
  [page, pageSize, q, prodi],
)

// --- table
const actions = (s: Student): RowAction[] => [
  { label: 'Detail', icon: Eye, onSelect: () => router.push(`/students/${s.id}`) },
  { label: 'Ubah', icon: Pencil, onSelect: () => openForm(s) },
  { label: 'Hapus', icon: Trash2, variant: 'destructive', onSelect: () => remove(s) },
]
const columns: ColumnDef<Student>[] = [
  { accessorKey: 'nim', header: 'NIM', size: 120, enableSorting: false },
  { accessorKey: 'name', header: 'Nama', enableSorting: false },
  { accessorKey: 'prodi', header: 'Program Studi', enableSorting: false },
  { accessorKey: 'angkatan', header: 'Angkatan', size: 100, enableSorting: false },
  { accessorKey: 'status', header: 'Status', size: 100, enableSorting: false, cell: ({ row }) => h(Badge, { variant: STUDENT_STATUS[row.original.status].variant, size: 'sm' }, () => STUDENT_STATUS[row.original.status].label) },
  { id: 'actions', header: () => h('span', { class: 'sr-only' }, 'Aksi'), size: 56, enableSorting: false, cell: ({ row }) => h(RowActions, { actions: actions(row.original) }) },
]

// --- add / edit
const formOpen = ref(false)
const editing = ref<Student | null>(null)
function openForm(s: Student | null = null) {
  editing.value = s
  formOpen.value = true
}

// --- delete
async function remove(s: Student) {
  const ok = await confirm({ title: `Hapus ${s.name}?`, description: 'Data yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', variant: 'destructive' })
  if (!ok) return
  await studentApi.remove(s.id)
  toast.success('Mahasiswa dihapus')
  refresh()
}
</script>

<template>
  <PageHeader title="Mahasiswa" description="Kelola data mahasiswa" :icon="GraduationCap">
    <template #actions>
      <Button @click="openForm()"><Plus /> Tambah</Button>
    </template>
  </PageHeader>

  <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
    <Select v-model="prodi">
      <SelectTrigger class="w-full sm:w-56"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Semua Program Studi</SelectItem>
        <SelectItem v-for="p in PRODI" :key="p" :value="p">{{ p }}</SelectItem>
      </SelectContent>
    </Select>
    <SearchInput v-model="q" :debounce="300" placeholder="Cari NIM atau nama..." />
  </div>

  <DataTable
    v-model:page="page"
    v-model:page-size="pageSize"
    :page-size-options="[10, 25, 50]"
    :columns="columns"
    :data="data?.data ?? []"
    :total="data?.total ?? 0"
    manual
    :loading="loading"
    :error="error"
    :search-active="!!q || prodi !== 'all'"
    empty-title="Belum Ada Data Mahasiswa"
    empty-description='Klik "Tambah" untuk membuat data baru.'
    @retry="refresh"
    @row-click="(s: Student) => router.push(`/students/${s.id}`)"
  />

  <StudentFormDialog v-model:open="formOpen" :student="editing" @saved="refresh()" />
</template>
