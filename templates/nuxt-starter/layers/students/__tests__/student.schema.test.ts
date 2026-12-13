import { describe, expect, it } from 'vitest'
import { studentPayloadSchema } from '../schemas/student.schema'

const valid = { nim: '22010001', name: 'Ahmad Fauzi', email: 'ahmad@student.unu-jogja.ac.id', prodi: 'Informatika', angkatan: '2024', status: 'active' }

describe('studentPayloadSchema', () => {
  it('accepts a valid student and coerces angkatan to a number', () => {
    expect(studentPayloadSchema.parse(valid).angkatan).toBe(2024)
  })

  it('rejects a NIM that is not 8 digits', () => {
    const r = studentPayloadSchema.safeParse({ ...valid, nim: '123' })
    expect(r.success).toBe(false)
    expect(r.error?.issues[0]?.message).toBe('NIM harus 8 digit')
  })

  it('rejects an unknown prodi', () => {
    expect(studentPayloadSchema.safeParse({ ...valid, prodi: 'Kedokteran' }).success).toBe(false)
  })
})
