// Runs the real service against the MSW handlers (the same ones the browser uses in dev).
import { describe, expect, it } from 'vitest'
import { studentService } from '../services/student.service'

describe('studentService', () => {
  it('lists one page and the total', async () => {
    const res = await studentService.list({ page: 1, pageSize: 5 })
    expect(res.data).toHaveLength(5)
    expect(res.total).toBe(36)
  })

  it('filters by prodi and search term', async () => {
    const res = await studentService.list({ prodi: 'Farmasi', q: 'nadia' })
    expect(res.data.length).toBeGreaterThan(0)
    expect(res.data.every(s => s.prodi === 'Farmasi' && s.name.includes('Nadia'))).toBe(true)
  })

  it('creates, updates and deletes a student', async () => {
    const created = await studentService.create({ nim: '26010999', name: 'Uji Coba', email: 'uji@student.unu-jogja.ac.id', prodi: 'Manajemen', angkatan: 2026, status: 'active' })
    const updated = await studentService.update(created.id, { ...created, status: 'leave' })
    expect(updated.status).toBe('leave')
    await studentService.remove(created.id)
    await expect(studentService.get(created.id)).rejects.toMatchObject({ statusCode: 404 })
  })
})
