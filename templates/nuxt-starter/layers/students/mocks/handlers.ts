import type { Paginated } from '#layers/base/types/api.type'
import type { Student, StudentStats, StudentStatus } from '../types/student.type'
import { API } from '#layers/base/mocks/api'
import { http, HttpResponse } from 'msw'
import { studentPayloadSchema } from '../schemas/student.schema'
import { db } from './data'

const notFound = () => HttpResponse.json({ message: 'Mahasiswa tidak ditemukan' }, { status: 404 })
const invalid = (message: string) => HttpResponse.json({ message }, { status: 422 })

// Mirrors the real API contract. Keep one handler per endpoint in student.service.ts.
export const handlers = [
  // GET /students?page=1&pageSize=10&q=ahmad&prodi=Informatika
  http.get(`${API}/students`, ({ request }) => {
    const p = new URL(request.url).searchParams
    const page = Number(p.get('page') ?? 1)
    const pageSize = Number(p.get('pageSize') ?? 10)
    const term = (p.get('q') ?? '').toLowerCase()
    const prodi = p.get('prodi') ?? ''
    const rows = db.students
      .filter(s => (!prodi || s.prodi === prodi) && `${s.nim} ${s.name}`.toLowerCase().includes(term))
      .sort((a, b) => b.id - a.id)
    return HttpResponse.json<Paginated<Student>>({ data: rows.slice((page - 1) * pageSize, page * pageSize), total: rows.length })
  }),

  http.get(`${API}/students/stats`, () => {
    const count = (status: StudentStatus) => db.students.filter(s => s.status === status).length
    const recent = [...db.students].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)
    return HttpResponse.json<StudentStats>({ total: db.students.length, active: count('active'), leave: count('leave'), graduated: count('graduated'), recent })
  }),

  http.get(`${API}/students/:id`, ({ params }) => {
    const s = db.students.find(x => x.id === Number(params.id))
    return s ? HttpResponse.json(s) : notFound()
  }),

  http.post(`${API}/students`, async ({ request }) => {
    const body = studentPayloadSchema.safeParse(await request.json())
    if (!body.success) return invalid(body.error.issues[0]!.message)
    const student: Student = { id: Math.max(0, ...db.students.map(s => s.id)) + 1, createdAt: new Date().toISOString(), ...body.data }
    db.students.push(student)
    return HttpResponse.json(student, { status: 201 })
  }),

  http.put(`${API}/students/:id`, async ({ params, request }) => {
    const s = db.students.find(x => x.id === Number(params.id))
    if (!s) return notFound()
    const body = studentPayloadSchema.safeParse(await request.json())
    if (!body.success) return invalid(body.error.issues[0]!.message)
    return HttpResponse.json(Object.assign(s, body.data))
  }),

  http.delete(`${API}/students/:id`, ({ params }) => {
    const before = db.students.length
    db.students = db.students.filter(s => s.id !== Number(params.id))
    return db.students.length < before ? HttpResponse.json({ ok: true }) : notFound()
  }),
]
