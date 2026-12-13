import type { PostPayload } from '../schemas/post.schema'

export type PostStatus = PostPayload['status']

export interface Post extends PostPayload {
  id: number
  slug: string
  /** HTML from the rich text editor. The API sanitizes it before storing. */
  body: string
  publishedAt: string | null
  updatedAt: string
  author: string
}

export interface PostListParams {
  page?: number
  pageSize?: number
  q?: string
  status?: PostStatus | ''
  category?: string
}
