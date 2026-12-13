---
layout: home
description: UNUY UI, UI framework Universitas Nahdlatul Ulama Yogyakarta untuk Vue 3 dan Nuxt 4. Komponen shadcn-vue dengan token UNU, blocks, starter, dan skill AI agent.
hero:
  name: UNUY UI
  text: UI framework untuk Vue & Nuxt
  tagline: shadcn-vue yang disesuaikan dengan design system UNU. Siap dipakai developer — dan AI agent.
  image:
    src: /logo-unu.png
    alt: Logo Universitas Nahdlatul Ulama Yogyakarta
  actions:
    - theme: brand
      text: Mulai
      link: /id/guide/introduction
    - theme: alt
      text: Komponen
      link: /id/components/
    - theme: alt
      text: Templates
      link: /id/templates/
features:
  - title: Install semua atau per komponen
    details: Satu paket npm. Nuxt module auto-import semua komponen (atau pilih sebagian). Vue cukup import yang dipakai — tree-shaken.
  - title: Blocks & page templates
    details: App shell (sidebar + navbar + breadcrumb + ⌘K), halaman auth, section landing page, halaman CRUD, detail, dashboard, error.
  - title: Ramah AI agent
    details: Skill `unuy-ui` plus server `@unuy/mcp` (props, varian, dan v-model persis hasil ekstraksi source, template halaman utuh, dan `validate_code`) untuk Kimi Code, Claude Code, Cursor, dan agent lain.
  - title: Token, bukan warna acak
    details: Tailwind v4 theme di @unuy/tokens — hijau UNU sebagai primary, status success/warning/info, dark mode via .dark.
---
