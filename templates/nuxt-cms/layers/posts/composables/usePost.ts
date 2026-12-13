import type { MaybeRefOrGetter } from 'vue'
import { queryOptions, useQuery } from '@tanstack/vue-query'
import { postService } from '../services/post.service'

export const postQuery = (id: number) => queryOptions({
  queryKey: ['posts', 'detail', id],
  queryFn: () => postService.get(id),
  retry: false,
})

export const publishedPostQuery = (slug: string) => queryOptions({
  queryKey: ['posts', 'slug', slug],
  queryFn: () => postService.bySlug(slug),
  retry: false,
})

export function usePost(id: MaybeRefOrGetter<number>) {
  return useQuery(computed(() => postQuery(toValue(id))))
}

export function usePublishedPost(slug: MaybeRefOrGetter<string>) {
  return useQuery(computed(() => publishedPostQuery(toValue(slug))))
}
