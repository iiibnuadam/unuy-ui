import { defineStore } from 'pinia'
import type { LoginPayload } from '../schemas/auth.schema'
import type { AuthUser } from '../types/api.type'
import { authService } from '../services/auth.service'

/** Session (client state). Kept in cookies so it survives reloads and is readable during SSR. */
export const useAuthStore = defineStore('auth', () => {
  const token = useCookie<string | null>('token', { sameSite: 'lax', maxAge: 60 * 60 * 8 })
  const user = useCookie<AuthUser | null>('user', { sameSite: 'lax', maxAge: 60 * 60 * 8 })
  const loggedIn = computed(() => !!token.value)

  async function login(payload: LoginPayload) {
    const res = await authService.login(payload)
    token.value = res.token
    user.value = res.user
    await nextTick() // useCookie writes in a watcher; let it flush before the middleware reads it
  }

  function logout() {
    token.value = null
    user.value = null
    return navigateTo('/login')
  }

  return { token, user, loggedIn, login, logout }
})
