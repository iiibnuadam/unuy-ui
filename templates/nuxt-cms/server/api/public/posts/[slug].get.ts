// GET /api/public/posts/:slug — 404 for drafts, so unpublished posts never leak.
export default defineEventHandler((event) => {
  const post = db.posts.find(p => p.slug === getRouterParam(event, 'slug') && p.status === 'published')
  if (!post) throw createError({ statusCode: 404, message: 'Berita tidak ditemukan' })
  return post
})
