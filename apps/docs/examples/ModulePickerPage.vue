<script setup lang="ts">
// Template: pick a module, then a role, after SSO sign-in (SIAKAD). Nuxt: app/pages/pilih-modul.vue.
import type { PickerModule } from '@unuy/vue/blocks/auth'
import { toast } from '@unuy/vue'
import { ref } from 'vue'

defineEmits<{ back: [] }>()

const moduleId = ref<string>()
const role = ref<string>()

const modules: PickerModule[] = [
  { id: 'rbac', name: 'RBAC', code: 'RBAC', roles: [{ value: 'superadmin', label: 'Superadmin' }, { value: 'operator', label: 'Operator' }] },
  { id: 'audit', name: 'Audit Log', code: 'ALG', roles: [{ value: 'auditor', label: 'Auditor' }] },
  { id: 'siakad', name: 'SIAKAD', code: 'SKD', roles: [
    { value: 'superadmin', label: 'Superadmin', description: 'Akses semua menu' },
    { value: 'dosen', label: 'Dosen' },
    { value: 'prodi', label: 'Prodi', description: 'Admin tingkat program studi' },
    { value: 'kaprodi', label: 'Kaprodi' },
  ] },
]
</script>

<template>
  <div class="bg-muted/60 flex min-h-dvh items-center p-4 sm:p-8">
    <UiModuleRolePicker
      v-model:module="moduleId"
      v-model:role="role"
      :modules="modules"
      user-name="Ahmad Fauzi"
      user-email="ahmad.fauzi@unu-jogja.ac.id"
      @back="$emit('back')"
      @submit="({ module, role: r }) => toast.success(`Masuk ke ${module.name} sebagai ${r.label}`)"
    />
  </div>
</template>
