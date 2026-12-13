import type { Paginated } from '#layers/base/types/api.type'
import type { StudentPayload } from '../schemas/student.schema'
import type { Student, StudentListParams, StudentStats } from '../types/student.type'
import { api } from '#layers/base/services/api'

/** One function per endpoint. Only composables call these. */
export const studentService = {
  list: (params: StudentListParams) => api<Paginated<Student>>('/students', { query: params }),
  stats: () => api<StudentStats>('/students/stats'),
  get: (id: number) => api<Student>(`/students/${id}`),
  create: (body: StudentPayload) => api<Student>('/students', { method: 'POST', body }),
  update: (id: number, body: StudentPayload) => api<Student>(`/students/${id}`, { method: 'PUT', body }),
  remove: (id: number) => api<{ ok: true }>(`/students/${id}`, { method: 'DELETE' }),
}
