/**
 * Session in cookies so it survives reloads and works during SSR.
 *   const { user, loggedIn, login, logout } = useAuth()
 */
export function useAuth() {
  const token = useCookie<string | null>('token', { sameSite: 'lax', maxAge: 60 * 60 * 8 })
  const user = useCookie<AuthUser | null>('user', { sameSite: 'lax', maxAge: 60 * 60 * 8 })

  async function login(credentials: { email: string, password: string }) {
    const res = await $fetch<{ token: string, user: AuthUser }>('/api/auth/login', { method: 'POST', body: credentials })
    token.value = res.token
    user.value = res.user
    await nextTick() // useCookie writes in a watcher; let it flush before the middleware reads it
  }

  function logout() {
    token.value = null
    user.value = null
    return navigateTo('/login')
  }

  return { token, user, loggedIn: computed(() => !!token.value), login, logout }
}
