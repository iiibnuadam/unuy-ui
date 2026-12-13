import { existsSync, readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vitepress'
import components from '../components/sidebar.json' with { type: 'json' }
import componentsId from '../id/components/sidebar.json' with { type: 'json' }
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
    if (m[1] === 'components') return transformPage(m[2], code, id.includes('/id/components/') ? 'id' : 'en')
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
// Public URL of the docs, for canonical links, og:url, og:image and the sitemap.
const site = (process.env.DOCS_SITE ?? `https://iiibnuadam.github.io${base}`).replace(/\/?$/, '/')
const ogImage = `${site}og.png`

export default defineConfig({
  base,
  title: 'UNUY UI',
  cleanUrls: true,
  ignoreDeadLinks: [/^\/storybook\//],
  lastUpdated: true,
  // Full-page demo frames (/preview/*) are not pages of their own.
  sitemap: { hostname: site, transformItems: items => items.filter(i => !i.url.includes('preview/')) },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { name: 'theme-color', content: '#15803d' }],
    ['meta', { name: 'author', content: 'Universitas Nahdlatul Ulama Yogyakarta' }],
    ['meta', { name: 'keywords', content: 'UNUY UI, UNU Yogyakarta, design system, Vue, Nuxt, shadcn-vue, reka-ui, Tailwind CSS, komponen UI' }],
    ['meta', { property: 'og:site_name', content: 'UNUY UI' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: ogImage }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'UNUY UI — the UI framework of Universitas Nahdlatul Ulama Yogyakarta' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: ogImage }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    // Bricolage Grotesque: the UNUY UI wordmark and headings. Philosopher: campus block demos.
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Philosopher:wght@400;700&display=swap' }],
  ],
  // Per page: canonical URL + og/twitter title, description and url.
  transformPageData(page) {
    const path = page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const isId = path === 'id' || path.startsWith('id/')
    const url = site + path
    const tagline = isId ? 'UI framework UNU untuk Vue & Nuxt' : 'The UNU UI framework for Vue & Nuxt'
    const title = page.frontmatter.layout === 'home' ? `UNUY UI — ${tagline}` : `${page.title} | UNUY UI`
    const description = page.frontmatter.description || page.description || `${tagline}.`
    // The same page in the other language, for hreflang.
    const en = isId ? path.replace(/^id\/?/, '') : path
    page.frontmatter.head ??= []
    if (path.startsWith('preview/')) page.frontmatter.head.push(['meta', { name: 'robots', content: 'noindex' }])
    page.frontmatter.head.push(
      ['link', { rel: 'canonical', href: url }],
      ['link', { rel: 'alternate', hreflang: 'en', href: site + en }],
      ['link', { rel: 'alternate', hreflang: 'id', href: site + (en ? `id/${en}` : 'id/') }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: site + en }],
      ['meta', { property: 'og:locale', content: isId ? 'id_ID' : 'en_US' }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
    )
  },
  vite: {
    plugins: [demoCode, tailwindcss()],
    ssr: { noExternal: ['@unuy/vue'] },
  },
  themeConfig: {
    logo: { src: '/logo-unu.png', alt: 'Universitas Nahdlatul Ulama Yogyakarta' },
    siteTitle: 'UNUY', // + the "UI" badge from theme/index.ts
    search: {
      provider: 'local',
      options: { locales: { id: { translations: { button: { buttonText: 'Cari', buttonAriaLabel: 'Cari' }, modal: { noResultsText: 'Tidak ada hasil untuk', resetButtonTitle: 'Hapus pencarian', footer: { selectText: 'pilih', navigateText: 'navigasi', closeText: 'tutup' } } } } } },
    },
    outline: { level: [2, 3] },
    socialLinks: [{ icon: 'github', link: 'https://github.com/iiibnuadam/unuy-ui' }],
    footer: { message: 'MIT License', copyright: '© Universitas Nahdlatul Ulama Yogyakarta' },
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      description: 'The UNU UI framework for Vue & Nuxt: shadcn-vue tuned to the UNU design system, ready for developers and AI agents.',
      themeConfig: theme('', {
        guide: 'Guide', components: 'Components', aiSkill: 'AI Skill', start: 'Getting started', intro: 'Introduction', install: 'Installation',
        starters: 'Starters / Boilerplate', theming: 'Theming & Tokens', aiMigration: 'AI & Migration', aiAgents: 'For AI agents',
        migrate: 'Migrate from unu-design-system', convert: 'Convert from React / vibe code', rules: 'Design rules', campus: 'Campus landing', allTemplates: 'All templates',
      }, components),
    },
    id: {
      label: 'Bahasa Indonesia',
      lang: 'id-ID',
      link: '/id/',
      description: 'UI framework UNU untuk Vue & Nuxt — shadcn-vue yang disesuaikan dengan design system UNU, siap dipakai developer dan AI agent.',
      themeConfig: {
        ...theme('/id', {
          guide: 'Panduan', components: 'Komponen', aiSkill: 'Skill AI', start: 'Mulai', intro: 'Pengenalan', install: 'Instalasi',
          starters: 'Starter / Boilerplate', theming: 'Theming & Token', aiMigration: 'AI & Migrasi', aiAgents: 'Untuk AI Agent',
          migrate: 'Migrasi dari unu-design-system', convert: 'Konversi dari React / vibe code', rules: 'Aturan desain', campus: 'Landing Kampus', allTemplates: 'Semua template',
        }, componentsId),
        outline: { level: [2, 3], label: 'Di halaman ini' },
        docFooter: { prev: 'Sebelumnya', next: 'Berikutnya' },
        lastUpdated: { text: 'Terakhir diperbarui' },
        langMenuLabel: 'Ganti bahasa',
        returnToTopLabel: 'Kembali ke atas',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Tampilan',
        lightModeSwitchTitle: 'Ganti ke mode terang',
        darkModeSwitchTitle: 'Ganti ke mode gelap',
        notFound: { title: 'HALAMAN TIDAK DITEMUKAN', quote: 'Halaman yang Anda cari tidak ada atau sudah dipindah.', linkText: 'Kembali ke beranda' },
      },
    },
  },
})

type Labels = Record<'guide' | 'components' | 'aiSkill' | 'start' | 'intro' | 'install' | 'starters' | 'theming' | 'aiMigration' | 'aiAgents' | 'migrate' | 'convert' | 'rules' | 'campus' | 'allTemplates', string>

/** Nav + sidebar for one locale; `p` is the path prefix ('' or '/id'). */
function theme(p: string, t: Labels, componentSidebar: unknown[]) {
  return {
    nav: [
      { text: t.guide, link: `${p}/guide/introduction` },
      { text: 'Foundations', link: `${p}/foundations/design-rules` },
      { text: t.components, link: `${p}/components/` },
      { text: 'Blocks', link: `${p}/blocks/app-shell` },
      { text: 'Templates', link: `${p}/templates/` },
      { text: 'Storybook', link: `${base}storybook/index.html`, target: '_blank' },
      { text: t.aiSkill, link: `${p}/guide/ai-agents` },
    ],
    sidebar: {
      [`${p}/guide/`]: [
        {
          text: t.start,
          items: [
            { text: t.intro, link: `${p}/guide/introduction` },
            { text: t.install, link: `${p}/guide/installation` },
            { text: t.starters, link: `${p}/guide/starters` },
            { text: t.theming, link: `${p}/guide/theming` },
            { text: 'Tech Stack', link: `${p}/guide/tech-stack` },
          ],
        },
        {
          text: t.aiMigration,
          items: [
            { text: t.aiAgents, link: `${p}/guide/ai-agents` },
            { text: t.migrate, link: `${p}/guide/migrate-from-layer` },
            { text: t.convert, link: `${p}/guide/convert-from-react` },
          ],
        },
      ],
      [`${p}/foundations/`]: [{ text: 'Foundations', items: [{ text: t.rules, link: `${p}/foundations/design-rules` }] }],
      [`${p}/components/`]: componentSidebar,
      [`${p}/blocks/`]: [
        {
          text: 'Blocks',
          items: [
            ['App Shell', 'app-shell'], ['Auth', 'auth'], ['Table', 'table'], ['Landing', 'landing'], [t.campus, 'campus'], ['Settings', 'settings'],
            ['Profile', 'profile'], ['Notifications', 'notifications'], ['Schedule', 'schedule'], ['Onboarding', 'onboarding'],
            ['Editor', 'editor'], ['Error Page', 'error-page'],
          ].map(([text, slug]) => ({ text, link: `${p}/blocks/${slug}` })),
        },
      ],
      [`${p}/templates/`]: [{ text: 'Templates', items: [{ text: t.allTemplates, link: `${p}/templates/` }] }],
    },
  }
}
