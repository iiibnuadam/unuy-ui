// Runs before every page. Pages with definePageMeta({ public: true }) skip it.
export default defineNuxtRouteMiddleware((to) => {
  if (to.meta.public) return
  const { loggedIn } = useAuth()
  if (!loggedIn.value) return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
})
