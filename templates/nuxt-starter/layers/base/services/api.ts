import { toast } from '@unuy/vue/sonner'
import { useAuthStore } from '../stores/useAuthStore'

/**
 * The only place that talks HTTP: base URL, auth token, error handling.
 * Services call it; pages, components and stores never call an URL themselves.
 * Base URL: NUXT_PUBLIC_API_BASE (default "/api", answered by the mock API while NUXT_MOCK is on).
 */
type ApiOptions = NonNullable<Parameters<typeof $fetch>[1]>

export function api<T>(url: string, options: ApiOptions = {}): Promise<T> {
  const { apiBase } = useRuntimeConfig().public
  const auth = useAuthStore()
  const headers = new Headers(options.headers)
  if (auth.token) headers.set('Authorization', `Bearer ${auth.token}`)

  return $fetch<T>(url, {
    baseURL: apiBase,
    ...options,
    headers,
    onResponseError({ response }) {
      if (response.status === 401 && auth.loggedIn) return void auth.logout()
      if (import.meta.client) toast.error(response._data?.message ?? 'Terjadi kesalahan, coba lagi.')
    },
  })
}
