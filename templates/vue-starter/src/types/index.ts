export type StudentStatus = 'active' | 'leave' | 'graduated'

export interface Student {
  id: number
  nim: string
  name: string
  email: string
  prodi: string
  angkatan: number
  status: StudentStatus
  createdAt: string
}

export type StudentInput = Omit<Student, 'id' | 'createdAt'>

export interface StudentQuery {
  page?: number
  pageSize?: number
  q?: string
  prodi?: string
}

/** Shape every list endpoint returns. */
export interface Paginated<T> {
  data: T[]
  total: number
}

export interface Breadcrumb {
  title: string
  to?: string
}

export interface AuthUser {
  id: number
  name: string
  email: string
  role: string
}
