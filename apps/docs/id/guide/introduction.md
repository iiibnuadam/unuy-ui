# Pengenalan

**UNUY UI** adalah UI framework untuk aplikasi Universitas Nahdlatul Ulama Yogyakarta. Basisnya [shadcn-vue](https://www.shadcn-vue.com) + [reka-ui](https://reka-ui.com) (headless & accessible), dengan style yang sudah disesuaikan ke design system UNU, ditambah komponen komposit, blocks, dan page template yang berulang di aplikasi kampus (SIAKAD, OBA, dst).

## Isi

| Paket | Isi |
|---|---|
| `@unuy/vue` | Semua komponen (`Button`, `DataTable`, `DynamicForm`, …), blocks (`AppShell`, `LoginForm`, `HeroSection`, …), dan Nuxt module (`@unuy/vue/nuxt`) |
| `@unuy/tokens` | Tema Tailwind CSS v4: warna, radius, dark mode. Tidak bergantung framework — nanti dipakai juga oleh versi React |
| `@unuy/mcp` | Server MCP + CLI `unuy-mcp`: API komponen hasil ekstraksi source, token, template halaman, dan `validate_code` untuk AI agent ([Untuk AI agent](./ai-agents)) |
| `create-unuy-ui-app` | Membuat project baru dari starter (`npx create-unuy-ui-app@latest`) |

| Starter | Untuk |
|---|---|
| `templates/nuxt-starter` | Project Nuxt 4 baru: layout dashboard & auth, login, halaman error, AGENTS.md |
| `templates/vue-starter` | Project Vue 3 + Vite + vue-router baru |

## Prinsip

1. **Token dulu.** Warna, radius, dan shadow datang dari token. Jangan menulis warna hex/oklch langsung di komponen.
2. **Pakai komponen komposit sebelum menulis sendiri.** Halaman CRUD = `PageHeader` + `SearchInput` + `DataTable` + `RowActions` + `Dialog`/`DynamicForm` + `useConfirm`.
3. **API shadcn-vue tidak diubah.** Komponen dasar punya props yang sama dengan shadcn-vue, jadi dokumentasi dan contoh shadcn-vue tetap berlaku.
4. **Bahasa UI default Indonesia.** Teks bawaan (placeholder, "Batal", "Simpan", empty state) berbahasa Indonesia dan bisa diganti lewat props.

## Selanjutnya

- [Instalasi](./installation)
- [Starter / Boilerplate](./starters)
- [Aturan desain](/id/foundations/design-rules)
- [Untuk AI agent](./ai-agents)
