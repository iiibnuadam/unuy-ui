import { z } from 'zod'

export const CATEGORIES = ['Akademik', 'Beasiswa', 'Kemahasiswaan', 'Riset', 'Kegiatan'] as const
export const POST_STATUSES = ['draft', 'published'] as const

/** API contract for create / update. The editor validates with it and submits the parsed data. */
export const postPayloadSchema = z.object({
  title: z.string().min(5, 'Judul minimal 5 karakter'),
  excerpt: z.string().max(200, 'Ringkasan maksimal 200 karakter').default(''),
  body: z.string().default(''),
  category: z.enum(CATEGORIES, { errorMap: () => ({ message: 'Pilih kategori' }) }),
  tags: z.array(z.string()).default([]),
  cover: z.string().url('URL gambar tidak valid').optional().or(z.literal('').transform(() => undefined)),
  status: z.enum(POST_STATUSES),
})
export type PostPayload = z.infer<typeof postPayloadSchema>
