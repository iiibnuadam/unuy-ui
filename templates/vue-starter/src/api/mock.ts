// ponytail: in-memory fake backend so the starter runs without a server; resets on reload.
// Set VITE_API_BASE in .env to use your real API, then delete this file.
import type { RequestOptions } from './client'
import type { Student, StudentInput, StudentStatus } from '@/types'
import { PRODI, studentSchema } from '@/utils/student'
import { ApiError } from './client'

const names = ['Ahmad Fauzi', 'Siti Nurhaliza', 'Rizky Pratama', 'Dewi Lestari', 'Muhammad Iqbal', 'Aisyah Putri', 'Fajar Nugroho', 'Nadia Rahma']
const statuses: StudentStatus[] = ['active', 'active', 'active', 'leave', 'graduated']

const students: Student[] = Array.from({ length: 36 }, (_, i) => ({
  id: i + 1,
  nim: `2${2 + (i % 4)}010${String(i + 1).padStart(3, '0')}`,
  name: names[i % names.length]!,
  email: `mhs${i + 1}@student.unu-jogja.ac.id`,
  prodi: PRODI[i % PRODI.length]!,
  angkatan: 2022 + (i % 4),
  status: statuses[i % statuses.length]!,
  createdAt: new Date(Date.UTC(2026, 0, 1 + i)).toISOString(),
}))

function find(id: number) {
  const s = students.find(x => x.id === id)
  if (!s) throw new ApiError(404, 'Mahasiswa tidak ditemukan')
  return s
}

function validate(body: unknown): StudentInput {
  const r = studentSchema.safeParse(body)
  if (!r.success) throw new ApiError(400, r.error.issues[0]!.message, r.error.issues)
  return r.data
}

export async function mockApi<T>(path: string, { method = 'GET', query = {}, body }: RequestOptions): Promise<T> {
  await new Promise(r => setTimeout(r, 300)) // feel the loading states
  const [, resource, id] = path.split('/')

  if (resource === 'auth' && method === 'POST') {
    const { email, password } = body as { email: string, password: string }
    if (password !== 'unu') throw new ApiError(401, 'Email atau password salah')
    return { token: crypto.randomUUID(), user: { id: 1, name: 'Admin UNU', email, role: 'Super Administrator' } } as T
  }

  if (resource === 'stats') {
    const count = (s: StudentStatus) => students.filter(x => x.status === s).length
    const recent = [...students].sort((a, b) => b.id - a.id).slice(0, 5)
    return { total: students.length, active: count('active'), leave: count('leave'), graduated: count('graduated'), recent } as T
  }

  if (resource === 'students' && !id) {
    if (method === 'POST') {
      const s: Student = { ...validate(body), id: Math.max(0, ...students.map(x => x.id)) + 1, createdAt: new Date().toISOString() }
      students.push(s)
      return s as T
    }
    const q = String(query.q ?? '').toLowerCase()
    const page = Number(query.page ?? 1)
    const pageSize = Number(query.pageSize ?? 10)
    const rows = students
      .filter(s => (!q || s.nim.includes(q) || s.name.toLowerCase().includes(q)) && (!query.prodi || s.prodi === query.prodi))
      .sort((a, b) => b.id - a.id)
    return { data: rows.slice((page - 1) * pageSize, page * pageSize), total: rows.length } as T
  }

  if (resource === 'students' && id) {
    const s = find(Number(id))
    if (method === 'PUT') return Object.assign(s, validate(body)) as T
    if (method === 'DELETE') {
      students.splice(students.indexOf(s), 1)
      return undefined as T
    }
    return s as T
  }

  throw new ApiError(404, `Mock: ${method} ${path} belum ada`)
}
