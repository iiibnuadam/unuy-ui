import { z } from 'zod'

export const loginPayloadSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
})
export type LoginPayload = z.infer<typeof loginPayloadSchema>
