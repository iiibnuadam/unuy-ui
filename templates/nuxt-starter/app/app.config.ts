import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { GraduationCap, Home, Settings } from '@lucide/vue'

export default defineAppConfig({
  app: {
    name: 'Nama Aplikasi',
    subtitle: 'Universitas Nahdlatul Ulama Yogyakarta',
    /** Where the login page goes after signing in. */
    home: '/dashboard',
  },
  // Sidebar menu. `label` = group heading. Items with `children` become collapsible sub-menus.
  // The active item follows the current URL (also for nested pages like /dashboard/students/12).
  nav: [
    { items: [{ title: 'Dashboard', to: '/dashboard', icon: Home }] },
    { label: 'Akademik', items: [{ title: 'Mahasiswa', to: '/dashboard/students', icon: GraduationCap }] },
    { label: 'Sistem', items: [{ title: 'Pengaturan', to: '/dashboard/settings', icon: Settings }] },
  ] satisfies NavGroup[],
})
