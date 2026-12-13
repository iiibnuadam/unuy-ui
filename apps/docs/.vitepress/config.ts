import { existsSync, readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vitepress'
import components from '../components/sidebar.json' with { type: 'json' }
import { transformPage } from '../scripts/examples.mjs'

const docs = new URL('../', import.meta.url)

// Before VitePress parses markdown: the ```vue fence after a <Demo> becomes its Code tab,
// component demos get their Storybook story id, and full-page demos (<Demo src="/preview/x" />)
// get the example's source as Code.
const demoCode: Plugin = {
  name: 'unuy:demo-code',
  enforce: 'pre',
  transform(code, id) {
    const m = id.match(/\/(components|blocks|templates)\/([\w-]+)\.md$/)
    if (!m) return
    if (m[1] === 'components') return transformPage(m[2], code)
    return code.replace(/<Demo\b([^>]*?)src="([^"]+)"([^>]*?)\/>/g, (all, a, src, b) => {
      const preview = new URL(`.${src}.md`, docs)
      const file = existsSync(preview) && readFileSync(preview, 'utf8').match(/from '\.\.\/(examples\/[A-Z]\w*\.vue)'/)?.[1]
      if (!file) return all
      const fence = '`'.repeat(4)
      const story = m[1] === 'blocks' ? ` story="blocks-${m[2]}--${src.split('/').pop()}"` : ''
      return `<Demo${a}src="${src}"${b}${story}>\n<template #code>\n\n${fence}vue [${file.split('/').pop()}]\n${readFileSync(new URL(file, docs), 'utf8').trim()}\n${fence}\n\n</template>\n</Demo>`
    })
  },
}

// GitHub Pages serves the repo at /<repo>/. Override with DOCS_BASE=/ for a custom domain.
const base = (process.env.DOCS_BASE ?? '/unuy-ui/') as `/${string}/`

export default defineConfig({
  base,
  lang: 'id-ID',
  title: 'UNUY UI',
  description: 'UI framework UNU untuk Vue & Nuxt — shadcn-vue yang disesuaikan dengan design system UNU, siap dipakai developer dan AI agent.',
  cleanUrls: true,
  ignoreDeadLinks: [/^\/storybook\//],
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#16a34a' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Philosopher:wght@400;700&display=swap' }],
  ],
  vite: {
    plugins: [demoCode, tailwindcss()],
    ssr: { noExternal: ['@unuy/vue'] },
  },
  themeConfig: {
    nav: [
      { text: 'Panduan', link: '/guide/introduction' },
      { text: 'Foundations', link: '/foundations/design-rules' },
      { text: 'Komponen', link: '/components/' },
      { text: 'Blocks', link: '/blocks/app-shell' },
      { text: 'Templates', link: '/templates/' },
      { text: 'Storybook', link: `${base}storybook/index.html`, target: '_blank' },
      { text: 'Skill AI', link: '/guide/ai-agents' },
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
            { text: 'Profile', link: '/blocks/profile' },
            { text: 'Notifications', link: '/blocks/notifications' },
            { text: 'Schedule', link: '/blocks/schedule' },
            { text: 'Onboarding', link: '/blocks/onboarding' },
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
