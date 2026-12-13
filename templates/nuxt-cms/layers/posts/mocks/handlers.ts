import type { Paginated } from '#layers/base/types/api.type'
import type { Post } from '../types/post.type'
import { API } from '#layers/base/mocks/api'
import { http, HttpResponse } from 'msw'
import { postPayloadSchema } from '../schemas/post.schema'
import { cleanHtml, db, uniqueSlug } from './data'

const notFound = () => HttpResponse.json({ message: 'Berita tidak ditemukan' }, { status: 404 })
const invalid = (message: string) => HttpResponse.json({ message }, { status: 422 })
const page = <T>(rows: T[], p: URLSearchParams, size = 10): Paginated<T> => {
  const n = Number(p.get('page') ?? 1)
  const pageSize = Number(p.get('pageSize') ?? size)
  return { data: rows.slice((n - 1) * pageSize, n * pageSize), total: rows.length }
}

// Mirrors the real API contract. Keep one handler per endpoint in post.service.ts.
export const handlers = [
  // GET /posts?page=1&q=beasiswa&status=draft&category=Akademik  (admin: all statuses)
  http.get(`${API}/posts`, ({ request }) => {
    const p = new URL(request.url).searchParams
    const term = (p.get('q') ?? '').toLowerCase()
    const status = p.get('status') ?? ''
    const category = p.get('category') ?? ''
    const rows = db.posts
      .filter(x => (!status || x.status === status) && (!category || x.category === category) && x.title.toLowerCase().includes(term))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    return HttpResponse.json(page(rows, p))
  }),

  http.get(`${API}/posts/:id`, ({ params }) => {
    const post = db.posts.find(x => x.id === Number(params.id))
    return post ? HttpResponse.json(post) : notFound()
  }),

  http.post(`${API}/posts`, async ({ request }) => {
    const body = postPayloadSchema.safeParse(await request.json())
    if (!body.success) return invalid(body.error.issues[0]!.message)
    const now = new Date().toISOString()
    const post: Post = {
      ...body.data,
      body: cleanHtml(body.data.body),
      id: Math.max(0, ...db.posts.map(x => x.id)) + 1,
      slug: uniqueSlug(body.data.title),
      publishedAt: body.data.status === 'published' ? now : null,
      updatedAt: now,
      author: 'Admin UNU', // ponytail: the real API takes it from the session
    }
    db.posts.push(post)
    return HttpResponse.json(post, { status: 201 })
  }),

  http.put(`${API}/posts/:id`, async ({ params, request }) => {
    const post = db.posts.find(x => x.id === Number(params.id))
    if (!post) return notFound()
    const body = postPayloadSchema.safeParse(await request.json())
    if (!body.success) return invalid(body.error.issues[0]!.message)
    const now = new Date().toISOString()
    return HttpResponse.json(Object.assign(post, body.data, {
      body: cleanHtml(body.data.body),
      slug: uniqueSlug(body.data.title, post.id),
      publishedAt: body.data.status === 'published' ? (post.publishedAt ?? now) : null, // first publish sets the date
      updatedAt: now,
    }))
  }),

  http.delete(`${API}/posts/:id`, ({ params }) => {
    const i = db.posts.findIndex(x => x.id === Number(params.id))
    if (i < 0) return notFound()
    db.posts.splice(i, 1)
    return HttpResponse.json({ ok: true })
  }),

  // GET /public/posts?page=1&category=Beasiswa: published only, newest first, no login
  http.get(`${API}/public/posts`, ({ request }) => {
    const p = new URL(request.url).searchParams
    const category = p.get('category') ?? ''
    const rows = db.posts
      .filter(x => x.status === 'published' && (!category || x.category === category))
      .sort((a, b) => b.publishedAt!.localeCompare(a.publishedAt!))
    return HttpResponse.json(page(rows, p, 9))
  }),

  // GET /public/posts/:slug: 404 for drafts, so unpublished posts never leak
  http.get(`${API}/public/posts/:slug`, ({ params }) => {
    const post = db.posts.find(x => x.slug === params.slug && x.status === 'published')
    return post ? HttpResponse.json(post) : notFound()
  }),
]
