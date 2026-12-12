import type { WatchSource } from 'vue'
import { ref, shallowRef, watch } from 'vue'

/**
 * Loading / error / data for one async call; re-runs when a `watch` source changes.
 *   const { data, loading, error, refresh } = useAsync(() => studentApi.list(query), [page, q])
 * ponytail: no cache or dedupe. Swap for @tanstack/vue-query if several pages share data.
 */
export function useAsync<T>(fn: () => Promise<T>, sources: WatchSource[] = []) {
  const data = shallowRef<T>()
  const loading = ref(false)
  const error = ref<string | null>(null)
  let call = 0

  async function refresh() {
    const id = ++call
    loading.value = true
    error.value = null
    try {
      const result = await fn()
      if (id === call) data.value = result // ignore stale responses
    }
    catch (e) {
      if (id === call) error.value = (e as Error).message
    }
    finally {
      if (id === call) loading.value = false
    }
  }

  watch(sources, refresh, { immediate: true })
  return { data, loading, error, refresh }
}
