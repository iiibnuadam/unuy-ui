export default defineEventHandler(async (event) => {
  const post = findPost(Number(getRouterParam(event, 'id')))
  const input = await readValidatedBody(event, postSchema.parse)
  const now = new Date().toISOString()
  return Object.assign(post, input, {
    body: cleanHtml(input.body),
    slug: uniqueSlug(input.title, post.id),
    // first publish sets the date; unpublishing clears it
    publishedAt: input.status === 'published' ? (post.publishedAt ?? now) : null,
    updatedAt: now,
  })
})
