import { onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

// Story ids from the built Storybook (/storybook/index.json); empty until it is built.
const ids = ref(new Set<string>())
let loading: Promise<void> | undefined

export function useStories() {
  onMounted(() => {
    loading ??= fetch(withBase('/storybook/index.json'))
      .then(r => (r.ok ? r.json() : { entries: {} }))
      .then((d: { entries: Record<string, unknown> }) => { ids.value = new Set(Object.keys(d.entries)) })
      .catch(() => {})
  })
  return { has: (id?: string) => !!id && ids.value.has(id), url: (id: string, q = '') => withBase(`/storybook/index.html?path=/story/${id}${q}`) }
}
