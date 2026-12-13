// Mock API: answers /api/** with the MSW handlers in layers/*/mocks while runtimeConfig.mock is on.
// Same handlers in the browser (through this route), during SSR, and in Vitest (layers/base/mocks/setup.ts).
// A real server/api route in any layer wins over this catch-all.
import type { RequestHandler } from 'msw'
import { getResponse } from 'msw'

export default defineEventHandler(async (event) => {
  if (!useRuntimeConfig(event).mock) throw createError({ statusCode: 404 })
  // Virtual module from layers/base/nuxt.config.ts (typed here; tsc cannot see Nitro virtuals).
  const { handlers } = await import('#mock-handlers' as string) as { handlers: RequestHandler[] }
  const res = await getResponse(handlers, toWebRequest(event))
  if (!res) throw createError({ statusCode: 404, message: `Belum ada mock untuk ${event.method} ${event.path}` })
  return res
})
