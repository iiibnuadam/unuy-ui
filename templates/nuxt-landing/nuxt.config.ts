import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@unuy/vue/nuxt'],
  unu: { prefix: 'Ui' },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      titleTemplate: '%s · Universitas Nahdlatul Ulama Yogyakarta',
      link: [
        // Philosopher for headings in the campus blocks (`font-display`).
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Philosopher:wght@700&display=swap' },
      ],
    },
  },
  // Static pages: `pnpm generate` → .output/public, host anywhere. The contact form needs `pnpm build` (server).
  routeRules: { '/': { prerender: true }, '/kampus': { prerender: true } },
})
