export default defineEventHandler((event) => {
  const post = findPost(Number(getRouterParam(event, 'id')))
  db.posts.splice(db.posts.indexOf(post), 1)
  return { ok: true }
})
