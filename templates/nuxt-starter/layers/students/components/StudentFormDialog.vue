<script setup lang="ts">
// Add / edit dialog: <StudentFormDialog v-model:open="open" :student="editing" />
// Lists, detail and stats refetch by themselves after a save (the mutation invalidates ['students']).
import type { FieldConfig } from '@unuy/vue/dynamic-form'
import type { Student } from '../types/student.type'
import { toast } from '@unuy/vue/sonner'
import { studentPayloadSchema } from '../schemas/student.schema'

const props = defineProps<{ student?: Student | null }>()
const open = defineModel<boolean>('open', { required: true })

const { create, update } = useStudentMutation()
const saving = computed(() => create.isPending.value || update.isPending.value)
const isEdit = computed(() => !!props.student)

const fields: FieldConfig[] = [
  { name: 'nim', type: 'text', label: 'NIM', placeholder: '22010001' },
  { name: 'name', type: 'text', label: 'Nama lengkap' },
  { name: 'email', type: 'email', label: 'Email', colSpan: 2 },
  { name: 'prodi', type: 'select', label: 'Program studi', options: PRODI.map(p => ({ value: p, label: p })) },
  { name: 'angkatan', type: 'number', label: 'Angkatan' },
  { name: 'status', type: 'radio', label: 'Status', colSpan: 2, options: Object.entries(STUDENT_STATUS).map(([value, s]) => ({ value, label: s.label })) },
]

async function save(values: Record<string, unknown>) {
  const body = studentPayloadSchema.parse(values)
  if (props.student) await update.mutateAsync({ id: props.student.id, body })
  else await create.mutateAsync(body)
  toast.success(isEdit.value ? 'Perubahan disimpan' : 'Mahasiswa ditambahkan')
  open.value = false
}
</script>

<template>
  <UiDialog v-model:open="open">
    <UiDialogContent class="sm:max-w-xl">
      <UiDialogHeader>
        <UiDialogTitle>{{ isEdit ? 'Ubah Mahasiswa' : 'Tambah Mahasiswa' }}</UiDialogTitle>
        <UiDialogDescription>Data Mahasiswa</UiDialogDescription>
      </UiDialogHeader>
      <UiDynamicForm
        :key="student?.id ?? 'new'"
        :fields="fields"
        :schema="studentPayloadSchema"
        :initial-values="student ?? { status: 'active', angkatan: new Date().getFullYear() }"
        :columns="2"
        :loading="saving"
        :submit-text="isEdit ? 'Simpan' : 'Tambahkan'"
        cancel-text="Batalkan"
        @submit="save"
        @cancel="open = false"
      />
    </UiDialogContent>
  </UiDialog>
</template>
