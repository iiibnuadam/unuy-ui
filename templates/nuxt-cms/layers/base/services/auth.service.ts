import type { LoginPayload } from '../schemas/auth.schema'
import type { AuthUser } from '../types/api.type'
import { api } from './api'

export const authService = {
  login: (payload: LoginPayload) => api<{ token: string, user: AuthUser }>('/auth/login', { method: 'POST', body: payload }),
}
