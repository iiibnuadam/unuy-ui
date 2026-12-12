import { toast } from '@unuy/vue/sonner'

/**
 * `$fetch` with the API base URL, the auth token, and error handling in one place.
 *   const api = useApi()
 *   const students = await api<Paginated<Student>>('/students', { query: { page: 1 } })
 * Base URL: NUXT_PUBLIC_API_BASE in .env (default "/api" = the mock in server/api).
 */
export function useApi() {
  const { token, logout } = useAuth()
  const { apiBase } = useRuntimeConfig().public

  return $fetch.create({
    baseURL: apiBase,
    onRequest({ options }) {
      if (token.value) options.headers.set('Authorization', `Bearer ${token.value}`)
    },
    onResponseError({ response }) {
      if (response.status === 401) return void logout()
      if (import.meta.client) toast.error(response._data?.message ?? 'Terjadi kesalahan, coba lagi.')
    },
  })
}
