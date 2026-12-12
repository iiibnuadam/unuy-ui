<script setup lang="ts">
// Template: data management page (list + filter + search + table + add/edit dialog + delete confirm).
// Nuxt: put in app/pages/dashboard/students.vue and add
//   definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Mahasiswa' }] })
// Replace the in-memory `students` with useFetch / your service.
import type { ColumnDef } from '@unuy/vue/data-table'
import type { FieldConfig } from '@unuy/vue/dynamic-form'
import type { RowAction } from '@unuy/vue/row-actions'
import { Eye, GraduationCap, Pencil, Plus, Trash2 } from '@lucide/vue'
import { Badge, RowActions, toast, useConfirm } from '@unuy/vue'
import { computed, h, ref } from 'vue'
import { z } from 'zod'

interface Student { id: number, nim: string, name: string, prodi: string, status: 'active' | 'leave' }

const prodiOptions = [
  { value: 'Informatika', label: 'Informatika' },
  { value: 'Akuntansi', label: 'Akuntansi' },
  { value: 'Manajemen', label: 'Manajemen' },
]

const students = ref<Student[]>(Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  nim: `22010${String(i + 1).padStart(3, '0')}`,
  name: ['Ahmad Fauzi', 'Siti Nurhaliza', 'Rizky Pratama', 'Dewi Lestari', 'Muhammad Iqbal', 'Aisyah Putri'][i % 6]!,
  prodi: prodiOptions[i % 3]!.value,
  status: i % 7 === 0 ? 'leave' : 'active',
})))

// --- filter + search
const search = ref('')
const prodi = ref('all')
const page = ref(1)
const searchActive = computed(() => search.value.trim() !== '' || prodi.value !== 'all')
const rows = computed(() => students.value.filter(s =>
  (prodi.value === 'all' || s.prodi === prodi.value)
  && `${s.nim} ${s.name}`.toLowerCase().includes(search.value.toLowerCase())))

// --- table
const confirm = useConfirm()
const actions = (s: Student): RowAction[] => [
  { label: 'Detail', icon: Eye, onSelect: () => toast(`Detail ${s.name}`) },
  { label: 'Ubah', icon: Pencil, onSelect: () => openForm(s) },
  { label: 'Hapus', icon: Trash2, variant: 'destructive', onSelect: () => remove(s) },
]
const columns: ColumnDef<Student>[] = [
  { accessorKey: 'nim', header: 'NIM', size: 120 },
  { accessorKey: 'name', header: 'Nama' },
  { accessorKey: 'prodi', header: 'Program Studi' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => h(Badge, { variant: row.original.status === 'active' ? 'success' : 'warning' }, () => row.original.status === 'active' ? 'Aktif' : 'Cuti'),
  },
  { id: 'actions', header: '', size: 56, enableSorting: false, cell: ({ row }) => h(RowActions, { actions: actions(row.original) }) },
]

// --- add / edit
const open = ref(false)
const editing = ref<Student | null>(null)
const schema = z.object({
  nim: z.string().regex(/^\d{8}$/, 'NIM 8 digit'),
  name: z.string().min(3, 'Minimal 3 karakter'),
  prodi: z.string({ required_error: 'Pilih program studi' }),
  status: z.enum(['active', 'leave']),
})
const fields: FieldConfig[] = [
  { name: 'nim', type: 'text', label: 'NIM', placeholder: '22010001' },
  { name: 'name', type: 'text', label: 'Nama lengkap' },
  { name: 'prodi', type: 'select', label: 'Program studi', options: prodiOptions },
  { name: 'status', type: 'radio', label: 'Status', options: [{ value: 'active', label: 'Aktif' }, { value: 'leave', label: 'Cuti' }] },
]

function openForm(s: Student | null = null) {
  editing.value = s
  open.value = true
}

function save(values: Record<string, any>) {
  if (editing.value) Object.assign(editing.value, values)
  else students.value.unshift({ id: Date.now(), ...(values as Omit<Student, 'id'>) })
  open.value = false
  toast.success(editing.value ? 'Perubahan disimpan' : 'Mahasiswa ditambahkan')
}

async function remove(s: Student) {
  const ok = await confirm({ title: `Hapus ${s.name}?`, description: 'Data yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', variant: 'destructive' })
  if (!ok) return
  students.value = students.value.filter(x => x.id !== s.id)
  toast.success('Mahasiswa dihapus')
}
</script>

<template>
  <UiPageHeader title="Mahasiswa" description="Kelola data mahasiswa" :icon="GraduationCap">
    <template #actions>
      <UiButton @click="openForm()"><Plus /> Tambah Mahasiswa</UiButton>
    </template>
  </UiPageHeader>

  <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
    <UiSelect v-model="prodi" @update:model-value="page = 1">
      <UiSelectTrigger class="w-full sm:w-56"><UiSelectValue /></UiSelectTrigger>
      <UiSelectContent>
        <UiSelectItem value="all">Semua Program Studi</UiSelectItem>
        <UiSelectItem v-for="o in prodiOptions" :key="o.value" :value="o.value">{{ o.label }}</UiSelectItem>
      </UiSelectContent>
    </UiSelect>
    <UiSearchInput v-model="search" placeholder="Cari NIM atau nama..." @update:model-value="page = 1" />
  </div>

  <UiDataTable
    v-model:page="page"
    :columns="columns"
    :data="rows"
    :search-active="searchActive"
    empty-title="Belum Ada Data Mahasiswa"
    empty-description='Klik "Tambah Mahasiswa" untuk membuat data baru.'
  />

  <UiDialog v-model:open="open">
    <UiDialogContent class="sm:max-w-xl">
      <UiDialogHeader>
        <UiDialogTitle>{{ editing ? 'Ubah Mahasiswa' : 'Tambah Mahasiswa' }}</UiDialogTitle>
        <UiDialogDescription>Lengkapi data di bawah ini.</UiDialogDescription>
      </UiDialogHeader>
      <UiDynamicForm
        :key="editing?.id ?? 'new'"
        :fields="fields"
        :schema="schema"
        :initial-values="editing ?? { status: 'active' }"
        :columns="2"
        @submit="save"
        @cancel="open = false"
      />
    </UiDialogContent>
  </UiDialog>
</template>
