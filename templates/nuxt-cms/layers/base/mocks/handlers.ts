import { http, HttpResponse } from 'msw'
import type { AuthUser } from '../types/api.type'
import { loginPayloadSchema } from '../schemas/auth.schema'
import { API } from './api'

// Demo login: any email + kata sandi "unu". Replace with your SSO / auth service.
export const handlers = [
  http.post(`${API}/auth/login`, async ({ request }) => {
    const body = loginPayloadSchema.safeParse(await request.json())
    if (!body.success || body.data.password !== 'unu') return HttpResponse.json({ message: 'Email atau password salah' }, { status: 401 })
    const user: AuthUser = { id: 1, name: 'Admin UNU', email: body.data.email, role: 'Super Administrator' }
    return HttpResponse.json({ token: crypto.randomUUID(), user })
  }),
]
