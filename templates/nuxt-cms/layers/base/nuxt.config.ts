import { globSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Base layer: what every feature needs (API client, auth store + middleware, server-state cache, mock API).
// Feature layers (layers/<feature>) may import from here; this layer never imports a feature.
const layersDir = fileURLToPath(new URL('..', import.meta.url))

export default defineNuxtConfig({
  modules: ['@pinia/nuxt'],
  runtimeConfig: {
    // NUXT_MOCK=false once the real API is ready (and set NUXT_PUBLIC_API_BASE).
    mock: true,
  },
  nitro: {
    // Every layers/<feature>/mocks/handlers.ts, for the mock route in server/api/[...].ts.
    virtual: {
      '#mock-handlers': () => {
        const files = globSync('*/mocks/handlers.ts', { cwd: layersDir }).map(f => `${layersDir}${f}`)
        return `${files.map((f, i) => `import { handlers as h${i} } from ${JSON.stringify(f)}`).join('\n')}
export const handlers = [${files.map((_, i) => `...h${i}`).join(', ')}]`
      },
    },
  },
})
