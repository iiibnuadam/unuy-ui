<script setup lang="ts">
// Demo frame for the docs previews. In a real app this is layouts/dashboard.vue.
import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { BookOpen, Calendar, ChevronRight, Grip, GraduationCap, Home, Settings, Users } from '@lucide/vue'

defineProps<{ path: string, breadcrumbs: { title: string, to?: string }[], context?: string, separator?: "slash" | "chevron" }>()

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
    :breadcrumb-separator="separator ?? 'chevron'"
    :user="{ name: 'Ahmad Fauzi', email: 'ahmad@unu-jogja.ac.id', role: 'Kaprodi', roles: ['Kaprodi', 'Dosen'], module: 'SIAKAD' }"
    :navigate="() => {}"
  >
    <template v-if="context" #sidebar-context>
      <button type="button" class="hover:bg-muted flex w-full items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium shadow-2xs">
        {{ context }}<ChevronRight class="text-muted-foreground size-4" />
      </button>
    </template>
    <template #navbar-actions>
      <slot name="actions" />
      <UiButton variant="ghost" size="icon" aria-label="Aplikasi lain"><Grip class="text-primary" /></UiButton>
    </template>
    <slot />
  </UiAppShell>
  <UiConfirmDialogProvider />
  <UiToaster rich-colors position="top-right" />
</template>
