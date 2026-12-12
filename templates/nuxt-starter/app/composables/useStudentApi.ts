/** One function per endpoint. Pages call these instead of writing URLs. */
export function useStudentApi() {
  const api = useApi()
  return {
    list: (query: StudentQuery) => api<Paginated<Student>>('/students', { query }),
    get: (id: number) => api<Student>(`/students/${id}`),
    create: (body: StudentInput) => api<Student>('/students', { method: 'POST', body }),
    update: (id: number, body: StudentInput) => api<Student>(`/students/${id}`, { method: 'PUT', body }),
    remove: (id: number) => api(`/students/${id}`, { method: 'DELETE' }),
  }
}
