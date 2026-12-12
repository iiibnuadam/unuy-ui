import { toast } from '@unuy/vue/sonner'
import { useAuth } from '@/composables/useAuth'
import { mockApi } from './mock'

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  query?: Record<string, string | number | undefined>
  body?: unknown
}

export class ApiError extends Error {
  constructor(public status: number, message: string, public data?: unknown) {
    super(message)
  }
}

const BASE = import.meta.env.VITE_API_BASE as string | undefined

/**
 * Every request goes through here: base URL, auth token, JSON, error toast, 401 → logout.
 *   const students = await api<Paginated<Student>>('/students', { query: { page: 1 } })
 * No VITE_API_BASE in .env → answered by the in-memory mock in ./mock.ts.
 */
export async function api<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { token, logout } = useAuth()
  try {
    if (!BASE) return await mockApi<T>(path, opts)

    const url = new URL(BASE + path, location.origin)
    for (const [k, v] of Object.entries(opts.query ?? {})) if (v !== undefined && v !== '') url.searchParams.set(k, String(v))
    const res = await fetch(url, {
      method: opts.method ?? 'GET',
      headers: { 'Content-Type': 'application/json', ...(token.value && { Authorization: `Bearer ${token.value}` }) },
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
    })
    const data = res.status === 204 ? undefined : await res.json().catch(() => undefined)
    if (!res.ok) throw new ApiError(res.status, data?.message ?? res.statusText, data)
    return data as T
  }
  catch (e) {
    const err = e instanceof ApiError ? e : new ApiError(0, 'Tidak dapat terhubung ke server.')
    if (err.status === 401 && path !== '/auth/login') logout()
    else if (path !== '/auth/login') toast.error(err.message)
    throw err
  }
}
