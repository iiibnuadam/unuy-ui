import { z } from 'zod'

export const CATEGORIES = ['Akademik', 'Beasiswa', 'Kemahasiswaan', 'Riset', 'Kegiatan'] as const

export const POST_STATUS: Record<PostStatus, { label: string, variant: 'success' | 'secondary' }> = {
  published: { label: 'Terbit', variant: 'success' },
  draft: { label: 'Draf', variant: 'secondary' },
}

/** "Beasiswa Unggulan 2027!" → "beasiswa-unggulan-2027" */
export function slugify(text: string) {
  return text.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export const postSchema = z.object({
  title: z.string().min(5, 'Judul minimal 5 karakter'),
  excerpt: z.string().max(200, 'Ringkasan maksimal 200 karakter').default(''),
  body: z.string().default(''),
  category: z.enum(CATEGORIES, { errorMap: () => ({ message: 'Pilih kategori' }) }),
  tags: z.array(z.string()).default([]),
  cover: z.string().url().optional().or(z.literal('').transform(() => undefined)),
  status: z.enum(['draft', 'published']),
})
