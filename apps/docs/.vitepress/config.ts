import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitepress'
import components from '../components/sidebar.json' with { type: 'json' }

// GitHub Pages serves the repo at /<repo>/. Override with DOCS_BASE=/ for a custom domain.
const base = (process.env.DOCS_BASE ?? '/unuy-ui/') as `/${string}/`

export default defineConfig({
  base,
  lang: 'id-ID',
  title: 'UNUY UI',
  description: 'UI framework UNU untuk Vue & Nuxt — shadcn-vue yang disesuaikan dengan design system UNU, siap dipakai developer dan AI agent.',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#16a34a' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Philosopher:wght@400;700&display=swap' }],
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: { noExternal: ['@unuy/vue'] },
  },
  themeConfig: {
    nav: [
      { text: 'Panduan', link: '/guide/introduction' },
      { text: 'Foundations', link: '/foundations/design-rules' },
      { text: 'Komponen', link: '/components/' },
      { text: 'Blocks', link: '/blocks/app-shell' },
      { text: 'Templates', link: '/templates/' },
      { text: 'llms.txt', link: `${base}llms.txt`, target: '_blank' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Mulai',
          items: [
            { text: 'Pengenalan', link: '/guide/introduction' },
            { text: 'Instalasi', link: '/guide/installation' },
            { text: 'Starter / Boilerplate', link: '/guide/starters' },
            { text: 'Theming & Token', link: '/guide/theming' },
          ],
        },
        {
          text: 'AI & Migrasi',
          items: [
            { text: 'Untuk AI Agent', link: '/guide/ai-agents' },
            { text: 'Migrasi dari unu-design-system', link: '/guide/migrate-from-layer' },
            { text: 'Konversi dari React / vibe code', link: '/guide/convert-from-react' },
          ],
        },
      ],
      '/foundations/': [
        { text: 'Foundations', items: [{ text: 'Aturan desain', link: '/foundations/design-rules' }] },
      ],
      '/components/': components,
      '/blocks/': [
        {
          text: 'Blocks',
          items: [
            { text: 'App Shell', link: '/blocks/app-shell' },
            { text: 'Auth', link: '/blocks/auth' },
            { text: 'Landing', link: '/blocks/landing' },
            { text: 'Landing Kampus', link: '/blocks/campus' },
            { text: 'Settings', link: '/blocks/settings' },
            { text: 'Editor', link: '/blocks/editor' },
            { text: 'Error Page', link: '/blocks/error-page' },
          ],
        },
      ],
      '/templates/': [
        { text: 'Templates', items: [{ text: 'Semua template', link: '/templates/' }] },
      ],
    },
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'Di halaman ini' },
    docFooter: { prev: 'Sebelumnya', next: 'Berikutnya' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/iiibnuadam/unuy-ui' }],
    footer: { message: 'MIT License', copyright: '© Universitas Nahdlatul Ulama Yogyakarta' },
  },
})
