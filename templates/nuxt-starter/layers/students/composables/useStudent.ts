import { queryOptions, useQuery } from '@tanstack/vue-query'
import { studentService } from '../services/student.service'

export const studentQuery = (id: number) => queryOptions({
  queryKey: ['students', 'detail', id],
  queryFn: () => studentService.get(id),
  retry: false, // a 404 will not turn into a 200 on retry
})

export const studentStatsQuery = () => queryOptions({
  queryKey: ['students', 'stats'],
  queryFn: () => studentService.stats(),
})

export function useStudent(id: MaybeRefOrGetter<number>) {
  return useQuery(computed(() => studentQuery(toValue(id))))
}

export function useStudentStats() {
  return useQuery(studentStatsQuery())
}
