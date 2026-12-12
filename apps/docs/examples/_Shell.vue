<script setup lang="ts">
// Demo frame for the docs previews. In a real app this is layouts/dashboard.vue.
import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { BookOpen, Calendar, GraduationCap, Home, Settings, Users } from '@lucide/vue'

defineProps<{ path: string, breadcrumbs: { title: string, to?: string }[] }>()

const nav: NavGroup[] = [
  { items: [{ title: 'Dashboard', to: '/dashboard', icon: Home }] },
  {
    label: 'Akademik',
    items: [
      { title: 'Mahasiswa', to: '/students', icon: GraduationCap },
      { title: 'Perkuliahan', icon: BookOpen, children: [
        { title: 'Kelas Saya', to: '/courses/classes' },
        { title: 'Penyusunan RPKPS', to: '/courses/rpkps' },
        { title: 'Soal dan Penilaian', to: '/courses/assessment' },
      ] },
      { title: 'Kalender Akademik', to: '/calendar', icon: Calendar, badge: 3 },
    ],
  },
  { label: 'Pengaturan', items: [{ title: 'Pengguna', to: '/users', icon: Users }, { title: 'Pengaturan', to: '/settings', icon: Settings }] },
]
</script>

<template>
  <UiAppShell
    :nav="nav"
    :current-path="path"
    app-name="SIAKAD"
    :breadcrumbs="breadcrumbs"
    :user="{ name: 'Ahmad Fauzi', email: 'ahmad@unu-jogja.ac.id', role: 'Kaprodi Informatika' }"
    :navigate="() => {}"
  >
    <slot />
  </UiAppShell>
  <UiConfirmDialogProvider />
  <UiToaster rich-colors position="top-right" />
</template>
