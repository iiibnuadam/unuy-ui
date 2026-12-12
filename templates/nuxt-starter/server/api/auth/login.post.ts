import { z } from 'zod'

const body = z.object({ email: z.string().email(), password: z.string().min(1) })

// Demo login: any email + password "unu". Replace with your SSO / auth service.
export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(event, body.parse)
  if (password !== 'unu') throw createError({ statusCode: 401, message: 'Email atau password salah' })
  const user: AuthUser = { id: 1, name: 'Admin UNU', email, role: 'Super Administrator' }
  return { token: crypto.randomUUID(), user }
})
