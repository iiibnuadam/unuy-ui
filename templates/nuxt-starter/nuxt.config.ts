import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@unuy/vue/nuxt'],
  // All UNUY UI components are auto-imported as <UiButton>, <UiDataTable>, <UiAppShell>, …
  // Register only some: unu: { components: ['button', 'dialog', 'data-table'] }
  unu: { prefix: 'Ui' },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: { head: { htmlAttrs: { lang: 'id' } } },
})
