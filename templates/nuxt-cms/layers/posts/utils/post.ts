// Auto-imported everywhere: POST_STATUS[p.status].label, CATEGORIES, slugify().
import type { PostStatus } from '../types/post.type'

export { CATEGORIES } from '../schemas/post.schema'

export const POST_STATUS: Record<PostStatus, { label: string, variant: 'success' | 'secondary' }> = {
  published: { label: 'Terbit', variant: 'success' },
  draft: { label: 'Draf', variant: 'secondary' },
}

/** "Beasiswa Unggulan 2027!" → "beasiswa-unggulan-2027" */
export function slugify(text: string) {
  return text.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
