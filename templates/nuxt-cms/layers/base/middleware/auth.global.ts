import { useAuthStore } from '../stores/useAuthStore'

// Runs before every page. Pages with definePageMeta({ public: true }) skip it.
export default defineNuxtRouteMiddleware((to) => {
  if (to.meta.public) return
  if (!useAuthStore().loggedIn) return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
})
