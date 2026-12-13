/** One function per endpoint. Pages call these instead of writing URLs. */
export function usePostApi() {
  const api = useApi()
  return {
    // admin (all statuses)
    list: (query: PostQuery) => api<Paginated<Post>>('/posts', { query }),
    get: (id: number) => api<Post>(`/posts/${id}`),
    create: (body: PostInput) => api<Post>('/posts', { method: 'POST', body }),
    update: (id: number, body: PostInput) => api<Post>(`/posts/${id}`, { method: 'PUT', body }),
    remove: (id: number) => api(`/posts/${id}`, { method: 'DELETE' }),
    // public site (published only)
    published: (query: PostQuery) => api<Paginated<Post>>('/public/posts', { query }),
    bySlug: (slug: string) => api<Post>(`/public/posts/${slug}`),
  }
}
