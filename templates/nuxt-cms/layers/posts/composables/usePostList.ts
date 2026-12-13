import type { MaybeRefOrGetter } from 'vue'
import type { PostListParams } from '../types/post.type'
import { keepPreviousData, queryOptions, useQuery } from '@tanstack/vue-query'
import { postService } from '../services/post.service'

/** Query keys: ['posts', ...]. Mutations invalidate ['posts'] so admin and public lists refetch. */
export const postListQuery = (params: PostListParams) => queryOptions({
  queryKey: ['posts', 'list', params],
  queryFn: () => postService.list(params),
  placeholderData: keepPreviousData,
})

export const publishedPostListQuery = (params: PostListParams) => queryOptions({
  queryKey: ['posts', 'published', params],
  queryFn: () => postService.published(params),
  placeholderData: keepPreviousData,
})

export function usePostList(params: MaybeRefOrGetter<PostListParams>) {
  return useQuery(computed(() => postListQuery(toValue(params))))
}

/** Public list. Pages `await suspense()` so the posts are in the server-rendered HTML (SEO). */
export function usePublishedPostList(params: MaybeRefOrGetter<PostListParams>) {
  return useQuery(computed(() => publishedPostListQuery(toValue(params))))
}
