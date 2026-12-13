import type { Paginated } from '#layers/base/types/api.type'
import type { PostPayload } from '../schemas/post.schema'
import type { Post, PostListParams } from '../types/post.type'
import { api } from '#layers/base/services/api'

/** One function per endpoint. Only composables call these. */
export const postService = {
  // admin (all statuses, needs login)
  list: (params: PostListParams) => api<Paginated<Post>>('/posts', { query: params }),
  get: (id: number) => api<Post>(`/posts/${id}`),
  create: (body: PostPayload) => api<Post>('/posts', { method: 'POST', body }),
  update: (id: number, body: PostPayload) => api<Post>(`/posts/${id}`, { method: 'PUT', body }),
  remove: (id: number) => api<{ ok: true }>(`/posts/${id}`, { method: 'DELETE' }),
  // public site (published only, no login)
  published: (params: PostListParams) => api<Paginated<Post>>('/public/posts', { query: params }),
  bySlug: (slug: string) => api<Post>(`/public/posts/${slug}`),
}
