import type { Paginated, Student, StudentInput, StudentQuery } from '@/types'
import { api } from './client'

/** One function per endpoint; pages never build URLs themselves. */
export const studentApi = {
  list: (query: StudentQuery) => api<Paginated<Student>>('/students', { query: { ...query } }),
  get: (id: number) => api<Student>(`/students/${id}`),
  create: (body: StudentInput) => api<Student>('/students', { method: 'POST', body }),
  update: (id: number, body: StudentInput) => api<Student>(`/students/${id}`, { method: 'PUT', body }),
  remove: (id: number) => api<void>(`/students/${id}`, { method: 'DELETE' }),
  stats: () => api<{ total: number, active: number, leave: number, graduated: number, recent: Student[] }>('/stats'),
}
