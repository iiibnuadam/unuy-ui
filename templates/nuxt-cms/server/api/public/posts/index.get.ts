// GET /api/public/posts?page=1&category=Beasiswa — published posts only, newest first. No login needed.
export default defineEventHandler((event) => {
  const { page = 1, pageSize = 9, category = '' } = getQuery(event) as PostQuery
  const rows = db.posts
    .filter(p => p.status === 'published' && (!category || p.category === category))
    .sort((a, b) => b.publishedAt!.localeCompare(a.publishedAt!))
  const start = (Number(page) - 1) * Number(pageSize)
  return { data: rows.slice(start, start + Number(pageSize)), total: rows.length } satisfies Paginated<Post>
})
