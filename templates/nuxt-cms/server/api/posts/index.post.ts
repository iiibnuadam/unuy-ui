export default defineEventHandler(async (event) => {
  const input = await readValidatedBody(event, postSchema.parse)
  const now = new Date().toISOString()
  const post: Post = {
    ...input,
    body: cleanHtml(input.body),
    id: Math.max(0, ...db.posts.map(p => p.id)) + 1,
    slug: uniqueSlug(input.title),
    publishedAt: input.status === 'published' ? now : null,
    updatedAt: now,
    author: 'Admin UNU', // ponytail: take it from the session once you have real auth
  }
  db.posts.push(post)
  return post
})
