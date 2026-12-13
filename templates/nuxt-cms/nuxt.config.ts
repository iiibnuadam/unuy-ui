import tailwindcss from '@tailwindcss/vite'

// Every folder in layers/ is loaded automatically (layers/base + one layer per feature).
// app/ is the top: theme, menu (app.config.ts), error page, layouts and every page (all routes).
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@unuy/vue/nuxt'],
  // All UNUY UI components are auto-imported as <UiButton>, <UiDataTable>, <UiAppShell>, …
  unu: { prefix: 'Ui' },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: { head: { htmlAttrs: { lang: 'id' }, titleTemplate: '%s · Portal Berita' } },
  runtimeConfig: {
    public: {
      // NUXT_PUBLIC_API_BASE: your backend. Default "/api" = the mock API (layers/*/mocks) served by Nuxt.
      apiBase: '/api',
    },
  },
})
