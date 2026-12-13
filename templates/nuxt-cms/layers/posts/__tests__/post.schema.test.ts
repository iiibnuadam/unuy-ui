import { describe, expect, it } from 'vitest'
import { postPayloadSchema } from '../schemas/post.schema'
import { slugify } from '../utils/post'

describe('postPayloadSchema', () => {
  it('turns an empty cover into undefined and requires a category', () => {
    expect(postPayloadSchema.parse({ title: 'Judul berita', category: 'Riset', cover: '', status: 'draft' }).cover).toBeUndefined()
    expect(postPayloadSchema.safeParse({ title: 'Judul berita', status: 'draft' }).error?.issues[0]?.message).toBe('Pilih kategori')
  })
})

describe('slugify', () => {
  it('lowercases, strips accents and punctuation', () => {
    expect(slugify('Beasiswa Unggulan 2027!')).toBe('beasiswa-unggulan-2027')
    expect(slugify('Café Ilmiah')).toBe('cafe-ilmiah')
  })
})
