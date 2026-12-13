import { reactive } from "vue"

export interface LoaderOptions {
  title?: string
  description?: string
}

// ponytail: one global overlay with a counter, so nested show/hide calls only hide after the last one.
export const loaderState = reactive({ count: 0, title: undefined as string | undefined, description: undefined as string | undefined })

/**
 * Full-screen loader for work the user must wait for (sign-in, switching module, big import).
 * Needs <LoaderProvider /> mounted once (e.g. in app.vue).
 *
 *   const loader = useLoader()
 *   await loader.wrap(() => api.import(file), { title: 'Mengimpor data' })
 */
export function useLoader() {
  function show(options: LoaderOptions | string = {}) {
    const o = typeof options === "string" ? { title: options } : options
    Object.assign(loaderState, { title: o.title, description: o.description, count: loaderState.count + 1 })
  }
  function hide() {
    loaderState.count = Math.max(0, loaderState.count - 1)
  }
  async function wrap<T>(fn: () => Promise<T>, options?: LoaderOptions | string): Promise<T> {
    show(options)
    try { return await fn() }
    finally { hide() }
  }
  return { show, hide, wrap, state: loaderState }
}
