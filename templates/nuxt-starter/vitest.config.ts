import { defineVitestConfig } from '@nuxt/test-utils/config'

// Tests sit next to their layer: layers/<feature>/__tests__. API calls hit the MSW handlers.
export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    include: ['layers/**/__tests__/*.test.ts'],
    setupFiles: ['./layers/base/mocks/setup.ts'],
  },
})
