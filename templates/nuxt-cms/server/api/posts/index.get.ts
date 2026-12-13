// GET /api/posts?page=1&pageSize=10&q=beasiswa&status=draft&category=Akademik  (admin: all statuses)
export default defineEventHandler((event) => {
  const { page = 1, pageSize = 10, q = '', status = '', category = '' } = getQuery(event) as PostQuery
  const term = String(q).toLowerCase()
  const rows = db.posts
    .filter(p => (!status || p.status === status) && (!category || p.category === category) && p.title.toLowerCase().includes(term))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  const start = (Number(page) - 1) * Number(pageSize)
  return { data: rows.slice(start, start + Number(pageSize)), total: rows.length } satisfies Paginated<Post>
})
