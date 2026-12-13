import type { MaybeRefOrGetter } from 'vue'
import type { StudentListParams } from '../types/student.type'
import { keepPreviousData, queryOptions, useQuery } from '@tanstack/vue-query'
import { studentService } from '../services/student.service'

/** Query keys: ['students', ...]. Mutations invalidate ['students'] so every list, detail and stat refetches. */
export const studentListQuery = (params: StudentListParams) => queryOptions({
  queryKey: ['students', 'list', params],
  queryFn: () => studentService.list(params),
  placeholderData: keepPreviousData, // keep the current page visible while the next one loads
})

export function useStudentList(params: MaybeRefOrGetter<StudentListParams>) {
  return useQuery(computed(() => studentListQuery(toValue(params))))
}
