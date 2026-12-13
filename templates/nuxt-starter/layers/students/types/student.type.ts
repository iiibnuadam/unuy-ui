import type { StudentPayload } from '../schemas/student.schema'

export type StudentStatus = StudentPayload['status']

export interface Student extends StudentPayload {
  id: number
  createdAt: string
}

export interface StudentListParams {
  page?: number
  pageSize?: number
  q?: string
  prodi?: string
}

export interface StudentStats {
  total: number
  active: number
  leave: number
  graduated: number
  recent: Student[]
}
