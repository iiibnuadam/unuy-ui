import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@unuy/vue/nuxt'],
  // All UNUY UI components are auto-imported as <UiButton>, <UiDataTable>, <UiAppShell>, …
  // Register only some: unu: { components: ['button', 'dialog', 'data-table'] }
  unu: { prefix: 'Ui' },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: { head: { htmlAttrs: { lang: 'id' }, titleTemplate: '%s · Nama Aplikasi' } },
  runtimeConfig: {
    // Override with NUXT_PUBLIC_API_BASE in .env. "/api" = the mock API in server/api.
    public: { apiBase: '/api' },
  },
})
