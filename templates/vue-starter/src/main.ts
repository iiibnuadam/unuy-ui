import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/main.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: () => import('./pages/LoginPage.vue'), meta: { layout: 'auth' } },
    { path: '/dashboard', component: () => import('./pages/DashboardPage.vue'), meta: { breadcrumbs: [{ title: 'Dashboard' }] } },
    { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue'), meta: { layout: 'blank' } },
  ],
})

createApp(App).use(router).mount('#app')
