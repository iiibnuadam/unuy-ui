import { Home, Settings, Users } from '@lucide/vue'
import type { NavGroup } from '@unuy/vue/blocks/app-shell'

export default defineAppConfig({
  app: {
    name: 'Nama Aplikasi',
    subtitle: 'Universitas Nahdlatul Ulama Yogyakarta',
  },
  // Sidebar menu. Items with `children` become collapsible sub-menus.
  nav: [
    { items: [{ title: 'Dashboard', to: '/dashboard', icon: Home }] },
    {
      label: 'Master Data',
      items: [
        { title: 'Pengguna', icon: Users, children: [{ title: 'Daftar Pengguna', to: '/dashboard/users' }] },
      ],
    },
    { label: 'Pengaturan', items: [{ title: 'Pengaturan', to: '/dashboard/settings', icon: Settings }] },
  ] satisfies NavGroup[],
})
