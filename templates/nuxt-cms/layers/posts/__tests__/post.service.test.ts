// Runs the real service against the MSW handlers (the same ones the app uses while the mock is on).
import type { PostPayload } from '../schemas/post.schema'
import { describe, expect, it } from 'vitest'
import { postService } from '../services/post.service'

describe('postService', () => {
  it('public list returns published posts only', async () => {
    const res = await postService.published({ pageSize: 50 })
    expect(res.total).toBeGreaterThan(0)
    expect(res.data.every(p => p.status === 'published')).toBe(true)
  })

  it('a draft is not reachable by its public slug', async () => {
    const { data } = await postService.list({ status: 'draft' })
    await expect(postService.bySlug(data[0]!.slug)).rejects.toMatchObject({ statusCode: 404 })
  })

  it('strips scripts from the body and gives a unique slug', async () => {
    const payload = { title: 'Pendaftaran Beasiswa Unggulan 2027 Dibuka', excerpt: '', body: '<p>ok</p><script>alert(1)</script>', category: 'Beasiswa', tags: [], status: 'published' } satisfies PostPayload
    const post = await postService.create(payload)
    expect(post.body).toBe('<p>ok</p>')
    expect(post.slug).toBe('pendaftaran-beasiswa-unggulan-2027-dibuka-2')
    expect((await postService.bySlug(post.slug)).id).toBe(post.id)
  })
})
