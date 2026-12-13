import type { RequestHandler } from 'msw'

// Every layers/<feature>/mocks/handlers.ts, for Vitest (setup.ts). The server gets the same list as #mock-handlers.
const modules = import.meta.glob<{ handlers: RequestHandler[] }>('../../*/mocks/handlers.ts', { eager: true })
export const handlers = Object.values(modules).flatMap(m => m.handlers)
