import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@unuy/vue/nuxt', '@nuxtjs/i18n'],
  unu: { prefix: 'Ui' },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      titleTemplate: '%s · Universitas Nahdlatul Ulama Yogyakarta',
      link: [
        // Philosopher for headings in the campus blocks (`font-display`).
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Philosopher:wght@700&display=swap' },
      ],
    },
  },
  // Indonesian at /, English at /en/…. For an English-first site set defaultLocale: 'en'
  // (then Indonesian moves to /id/…). The copy for each language lives in app/data and app/data/en.
  i18n: {
    locales: [
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia' },
      { code: 'en', language: 'en-US', name: 'English' },
    ],
    defaultLocale: 'id',
    strategy: 'prefix_except_default',
    // The site's public URL, for hreflang and canonical links: set NUXT_PUBLIC_I18N_BASE_URL in .env (see .env.example).
    baseUrl: '',
    detectBrowserLanguage: false,
  },
  // Static pages: `pnpm generate` → .output/public, host anywhere. The contact form needs `pnpm build` (server).
  routeRules: {
    '/': { prerender: true },
    '/kampus': { prerender: true },
    '/en': { prerender: true },
    '/en/kampus': { prerender: true },
  },
})
