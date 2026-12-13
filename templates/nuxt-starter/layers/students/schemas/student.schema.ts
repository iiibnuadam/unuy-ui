import { z } from 'zod'

export const PRODI = ['Informatika', 'Akuntansi', 'Manajemen', 'Farmasi'] as const
export const STUDENT_STATUSES = ['active', 'leave', 'graduated'] as const

/** API contract for create / update. The form validates with it and submits `parse(values)`. */
export const studentPayloadSchema = z.object({
  nim: z.string().regex(/^\d{8}$/, 'NIM harus 8 digit'),
  name: z.string().min(3, 'Minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  prodi: z.enum(PRODI, { required_error: 'Pilih program studi' }),
  angkatan: z.coerce.number().int().min(2000).max(2100),
  status: z.enum(STUDENT_STATUSES),
})
export type StudentPayload = z.infer<typeof studentPayloadSchema>
