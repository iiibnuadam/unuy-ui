import type { NavGroup } from '@unuy/vue/blocks/app-shell'
import { GraduationCap, LayoutDashboard, Settings } from '@lucide/vue'

export const app = { name: 'Nama Aplikasi', subtitle: 'Universitas Nahdlatul Ulama Yogyakarta' }

// Sidebar menu. Add a page: route in router.ts + an item here.
export const nav: NavGroup[] = [
  { items: [{ title: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }] },
  { label: 'Akademik', items: [{ title: 'Mahasiswa', to: '/students', icon: GraduationCap }] },
  { label: 'Sistem', items: [{ title: 'Pengaturan', to: '/settings', icon: Settings }] },
]
