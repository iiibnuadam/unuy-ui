import type { Breadcrumb } from '@/types'
import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

declare module 'vue-router' {
  interface RouteMeta {
    /** 'dashboard' (default), 'auth' or 'blank'. See App.vue. */
    layout?: 'dashboard' | 'auth' | 'blank'
    breadcrumbs?: Breadcrumb[]
    /** Reachable without logging in. */
    public?: boolean
    title?: string
  }
}

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/login', component: () => import('@/pages/LoginPage.vue'), meta: { layout: 'auth', public: true, title: 'Masuk' } },
    { path: '/dashboard', component: () => import('@/pages/DashboardPage.vue'), meta: { title: 'Dashboard', breadcrumbs: [{ title: 'Dashboard' }] } },
    { path: '/students', component: () => import('@/pages/students/StudentListPage.vue'), meta: { title: 'Mahasiswa', breadcrumbs: [{ title: 'Akademik' }, { title: 'Mahasiswa' }] } },
    { path: '/students/:id(\\d+)', component: () => import('@/pages/students/StudentDetailPage.vue'), props: r => ({ id: Number(r.params.id) }), meta: { title: 'Detail Mahasiswa', breadcrumbs: [{ title: 'Akademik' }, { title: 'Mahasiswa', to: '/students' }, { title: 'Detail' }] } },
    { path: '/settings', component: () => import('@/pages/SettingsPage.vue'), meta: { title: 'Pengaturan', breadcrumbs: [{ title: 'Pengaturan' }] } },
    { path: '/:pathMatch(.*)*', component: () => import('@/pages/NotFoundPage.vue'), meta: { layout: 'blank', public: true } },
  ],
})

// Auth guard: guests go to /login?redirect=<where they wanted to go>.
router.beforeEach((to) => {
  if (!to.meta.public && !useAuth().loggedIn.value) return { path: '/login', query: { redirect: to.fullPath } }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Nama Aplikasi` : 'Nama Aplikasi'
})
