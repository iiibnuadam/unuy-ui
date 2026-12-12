import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { Home, Settings, Users } from '@lucide/vue'

export const app = { name: 'Nama Aplikasi', subtitle: 'Universitas Nahdlatul Ulama Yogyakarta' }

export const nav: NavGroup[] = [
  { items: [{ title: 'Dashboard', to: '/dashboard', icon: Home }] },
  { label: 'Master Data', items: [{ title: 'Pengguna', icon: Users, children: [{ title: 'Daftar Pengguna', to: '/users' }] }] },
  { label: 'Pengaturan', items: [{ title: 'Pengaturan', to: '/settings', icon: Settings }] },
]
