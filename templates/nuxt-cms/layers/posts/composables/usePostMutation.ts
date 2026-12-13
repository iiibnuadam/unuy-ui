import type { PostPayload } from '../schemas/post.schema'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import { postService } from '../services/post.service'

export function usePostMutation() {
  const queryClient = useQueryClient()
  const onSuccess = () => queryClient.invalidateQueries({ queryKey: ['posts'] })

  return {
    create: useMutation({ mutationFn: (body: PostPayload) => postService.create(body), onSuccess }),
    update: useMutation({ mutationFn: ({ id, body }: { id: number, body: PostPayload }) => postService.update(id, body), onSuccess }),
    remove: useMutation({ mutationFn: (id: number) => postService.remove(id), onSuccess }),
  }
}
