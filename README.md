# UNUY UI

UI framework untuk aplikasi Universitas Nahdlatul Ulama Yogyakarta — **Vue 3 & Nuxt 4**, berbasis [shadcn-vue](https://www.shadcn-vue.com) + [reka-ui](https://reka-ui.com) yang disesuaikan dengan design system UNU. Dibuat supaya enak dipakai developer **dan** AI agent.

📚 Docs: https://unuy-ui.ibnuadam.my.id · 🤖 Skill AI agent: `npx skills add iiibnuadam/unuy-ui`

## Pakai

```bash
# Nuxt 4
pnpm add @unuy/vue @lucide/vue
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({ modules: ['@unuy/vue/nuxt'] })
```

```css
/* main.css */
@import "tailwindcss";
@import "@unuy/vue/style.css";
```

```vue
<UiButton>Simpan</UiButton>   <!-- semua komponen auto-import dengan prefix Ui -->
```

Vue biasa: `import { Button } from '@unuy/vue/button'`. Detail: [Instalasi](https://unuy-ui.ibnuadam.my.id/guide/installation).

Project baru dari boilerplate:

```bash
npx create-unuy-ui-app@latest   # pilih: dashboard Nuxt/Vue, landing page, CMS
```

## Isi repo

```
packages/
  tokens/   @unuy/tokens — tema Tailwind v4 (framework-agnostic)
  vue/      @unuy/vue    — komponen, blocks, Nuxt module
  create-unuy-ui-app/  CLI: npx create-unuy-ui-app@latest
apps/
  docs/     situs docs (VitePress) + templates
templates/
  nuxt-starter/  boilerplate admin Nuxt 4 (contoh Data Mahasiswa)
  vue-starter/   boilerplate admin Vue 3 + Vite
  nuxt-landing/  landing page produk + situs kampus/PMB
  nuxt-cms/      CMS / portal berita (admin + situs publik)
skills/
  unuy-ui/       skill untuk AI agent (npx skills add iiibnuadam/unuy-ui)
```

## Develop

Node ≥ 22.19 (`nvm use`), pnpm 10.

```bash
pnpm install
pnpm --filter @unuy/vue build      # build library (starter & docs memakai dist)
pnpm dev:docs                      # docs di http://localhost:5173/unuy-ui/
pnpm dev:storybook                 # Storybook di http://localhost:6006 (story digenerate dari docs)
pnpm --filter unu-nuxt-starter dev # coba di Nuxt
pnpm --filter @unuy/vue test
```

Mau kontribusi: perbaiki bug, tambah komponen, block, template halaman, starter, atau docs? Baca [CONTRIBUTING.md](./CONTRIBUTING.md). Langkah teknis menambah komponen ada di [AGENTS.md](./AGENTS.md#menambah-komponen).

## Rilis

1. Naikkan `version` di semua `packages/*/package.json` (harus sama), update `CHANGELOG.md`.
2. Commit, lalu `git tag vX.Y.Z && git push origin main vX.Y.Z`.
3. Workflow **Release** mem-publish ke npm lewat Trusted Publishing (tanpa token). Docs ter-deploy otomatis ke GitHub Pages setiap push ke `main`.

## Lisensi

MIT
