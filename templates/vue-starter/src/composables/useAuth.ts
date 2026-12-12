import type { AuthUser } from '@/types'
import { computed, ref, watch } from 'vue'
import { api } from '@/api/client'
import { router } from '@/router'

// Module-level refs = one shared session for the whole app.
const token = ref(localStorage.getItem('token'))
const user = ref<AuthUser | null>(JSON.parse(localStorage.getItem('user') ?? 'null'))
watch(token, v => v ? localStorage.setItem('token', v) : localStorage.removeItem('token'))
watch(user, v => v ? localStorage.setItem('user', JSON.stringify(v)) : localStorage.removeItem('user'))

/**
 *   const { user, loggedIn, login, logout } = useAuth()
 */
export function useAuth() {
  async function login(credentials: { email: string, password: string }) {
    const res = await api<{ token: string, user: AuthUser }>('/auth/login', { method: 'POST', body: credentials })
    token.value = res.token
    user.value = res.user
  }

  function logout() {
    token.value = null
    user.value = null
    router.push('/login')
  }

  return { token, user, loggedIn: computed(() => !!token.value), login, logout }
}
