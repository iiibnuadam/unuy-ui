import type { StudentStatus } from '@/types'
import { z } from 'zod'

export const PRODI = ['Informatika', 'Akuntansi', 'Manajemen', 'Farmasi'] as const

export const STUDENT_STATUS: Record<StudentStatus, { label: string, variant: 'success' | 'warning' | 'info' }> = {
  active: { label: 'Aktif', variant: 'success' },
  leave: { label: 'Cuti', variant: 'warning' },
  graduated: { label: 'Lulus', variant: 'info' },
}

/** Form validation; your backend should validate the same rules. */
export const studentSchema = z.object({
  nim: z.string().regex(/^\d{8}$/, 'NIM harus 8 digit'),
  name: z.string().min(3, 'Minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  prodi: z.enum(PRODI, { required_error: 'Pilih program studi' }),
  angkatan: z.coerce.number().int().min(2000).max(2100),
  status: z.enum(['active', 'leave', 'graduated']),
})
