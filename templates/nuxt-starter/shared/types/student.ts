// `shared/` is auto-imported in both app/ and server/ (Nuxt 4).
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
