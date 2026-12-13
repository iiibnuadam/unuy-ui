import type { StudentPayload } from '../schemas/student.schema'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { studentService } from '../services/student.service'

export function useStudentMutation() {
  const queryClient = useQueryClient()
  const onSuccess = () => queryClient.invalidateQueries({ queryKey: ['students'] })

  return {
    create: useMutation({ mutationFn: (body: StudentPayload) => studentService.create(body), onSuccess }),
    update: useMutation({ mutationFn: ({ id, body }: { id: number, body: StudentPayload }) => studentService.update(id, body), onSuccess }),
    remove: useMutation({ mutationFn: (id: number) => studentService.remove(id), onSuccess }),
  }
}
