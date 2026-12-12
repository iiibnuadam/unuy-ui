<script setup lang="ts">
// Add / edit dialog. Nuxt names it after its folder: <StudentsFormDialog v-model:open="open" :student="editing" @saved="refresh()" />
import type { FieldConfig } from '@unuy/vue/dynamic-form'
import { toast } from '@unuy/vue/sonner'

const props = defineProps<{ student?: Student | null }>()
const emit = defineEmits<{ saved: [student: Student] }>()
const open = defineModel<boolean>('open', { required: true })

const api = useStudentApi()
const saving = ref(false)
const isEdit = computed(() => !!props.student)

const fields: FieldConfig[] = [
  { name: 'nim', type: 'text', label: 'NIM', placeholder: '22010001' },
  { name: 'name', type: 'text', label: 'Nama lengkap' },
  { name: 'email', type: 'email', label: 'Email', colSpan: 2 },
  { name: 'prodi', type: 'select', label: 'Program studi', options: PRODI.map(p => ({ value: p, label: p })) },
  { name: 'angkatan', type: 'number', label: 'Angkatan' },
  { name: 'status', type: 'radio', label: 'Status', colSpan: 2, options: Object.entries(STUDENT_STATUS).map(([value, s]) => ({ value, label: s.label })) },
]

async function save(values: Record<string, any>) {
  saving.value = true
  try {
    const input = values as StudentInput
    const saved = props.student ? await api.update(props.student.id, input) : await api.create(input)
    toast.success(isEdit.value ? 'Perubahan disimpan' : 'Mahasiswa ditambahkan')
    emit('saved', saved)
    open.value = false
  }
  finally {
    saving.value = false
  }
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
        :schema="studentSchema"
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
