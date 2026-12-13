// `shared/` is auto-imported in both app/ and server/ (Nuxt 4).
export type PostStatus = 'draft' | 'published'

export interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  /** HTML from the rich text editor, sanitized on the server. */
  body: string
  category: string
  tags: string[]
  cover?: string
  status: PostStatus
  publishedAt: string | null
  updatedAt: string
  author: string
}

export type PostInput = Pick<Post, 'title' | 'excerpt' | 'body' | 'category' | 'tags' | 'cover' | 'status'>

export interface PostQuery {
  page?: number
  pageSize?: number
  q?: string
  status?: PostStatus | ''
  category?: string
}
