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
