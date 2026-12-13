import type { DehydratedState } from '@tanstack/vue-query'
import { dehydrate, hydrate, QueryClient, VueQueryPlugin } from '@tanstack/vue-query'

// Server state (API data) lives in TanStack Query. One client per request on the server.
export default defineNuxtPlugin((nuxt) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
  })
  nuxt.vueApp.use(VueQueryPlugin, { queryClient })

  // Queries awaited during SSR (`await query.suspense()`) are sent to the browser instead of refetched.
  const state = useState<DehydratedState | null>('vue-query', () => null)
  if (import.meta.server) nuxt.hooks.hook('app:rendered', () => { state.value = dehydrate(queryClient) })
  if (import.meta.client && state.value) hydrate(queryClient, state.value)
})
