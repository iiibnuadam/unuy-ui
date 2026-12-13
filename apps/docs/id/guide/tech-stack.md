---
description: Daftar lengkap dependensi UNUY UI dan starter-nya (Vue, Nuxt, Tailwind v4, reka-ui, vee-validate, zod, Pinia, TanStack Query, MSW, Vitest) beserta versi dan fungsinya.
---

# Tech Stack

Semua yang dipakai UNUY UI dan starter-nya, beserta versi dan alasannya. Versi mengikuti `package.json` di repo; tanda `^` berarti versi minor/patch yang lebih baru juga cocok.

## Ringkasan

| Lapisan | Pilihan |
|---|---|
| Framework | Vue 3 (Composition API, `<script setup lang="ts">`) · Nuxt 4 · TypeScript strict |
| Styling | Tailwind CSS v4 + token UNU (`@unuy/tokens`) |
| Komponen | shadcn-vue (gaya New York) di atas reka-ui, disesuaikan dengan design system UNU |
| Form | vee-validate + zod |
| Data server | TanStack Query (cache, loading, refetch) + `$fetch` |
| State global | Pinia |
| Tabel | TanStack Table |
| Mock API & tes | MSW + Vitest |
| Tooling | pnpm · Vite · VitePress (docs) · Storybook |

## Inti

| Paket | Versi | Dipakai untuk |
|---|---|---|
| [vue](https://vuejs.org) | `^3.5` | Framework UI. Semua komponen memakai Composition API. |
| [nuxt](https://nuxt.com) | `^4.2` | Starter Nuxt: SSR, routing berbasis file, auto-import, [layers](./starters#struktur-folder). Modul `@unuy/vue/nuxt` mendaftarkan semua komponen dengan prefix `Ui`. |
| [typescript](https://www.typescriptlang.org) | `^5.9` | Tipe untuk props, emits, dan API. `vue-tsc` untuk typecheck. |
| [vite](https://vite.dev) | `^7` / `^8` | Bundler untuk paket, vue-starter, docs, dan Storybook. |
| [vue-router](https://router.vuejs.org) | `^4.6` | Routing di vue-starter (Nuxt memakainya di balik layar). |

## Styling

| Paket | Versi | Dipakai untuk |
|---|---|---|
| [tailwindcss](https://tailwindcss.com) + `@tailwindcss/vite` | `^4.1` | Utility CSS. Tema ditulis dengan `@theme` di CSS, tanpa `tailwind.config.js`. |
| `@unuy/tokens` | `0.2` | Token UNU: skala hijau `unu-50…950`, gold, landing, token semantik (`primary`, `success`, `warning`, …), radius, dark mode via `.dark`. Lihat [Theming & Token](./theming). |
| [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) | `^1.4` | Animasi masuk/keluar dialog, popover, sheet. |
| [class-variance-authority](https://cva.style) | `^0.7` | Varian komponen (`variant`, `size`) di Button, Badge, Alert, Tabs. |
| [cn](https://www.npmjs.com/package/cn) | `^0.5` | Menggabungkan class Tailwind tanpa bentrok (`cn('px-2', props.class)`). |

## Komponen

| Paket | Versi | Dipakai untuk |
|---|---|---|
| [reka-ui](https://reka-ui.com) | `^2.12` | Primitive headless yang aksesibel (keyboard, fokus, ARIA): Dialog, Select, Popover, Tabs, Combobox, Calendar, dan lainnya. |
| [shadcn-vue](https://www.shadcn-vue.com) | (kode disalin) | Dasar komponen. API-nya dipertahankan, jadi contoh shadcn-vue tetap jalan. |
| [@vueuse/core](https://vueuse.org) | `^15` | Utilitas reaktif (`useMediaQuery`, `useDebounceFn`, `useResizeObserver`). |
| [@lucide/vue](https://lucide.dev) | `^1` | Ikon. Import per ikon: `import { Plus } from '@lucide/vue'`. |
| [@tanstack/vue-table](https://tanstack.com/table) | `^8.21` | Mesin `DataTable`: sorting, pagination, seleksi baris, kolom beku. |
| [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/) | `^3.12` | Tanggal di `Calendar`, `DatePicker`, `DateRangePicker` (zona waktu dan locale `id-ID`). |
| [embla-carousel-vue](https://www.embla-carousel.com) | `^8.6` | `Carousel`, `GalleryCarousel`, `QuoteCarousel`. |
| [vue-sonner](https://vue-sonner.vercel.app) | `^2.1` | Toast: `toast.success('Tersimpan')`. |
| [vue-input-otp](https://vue-input-otp.vercel.app) | `^0.4` | Komponen `InputOtp` (`OtpForm` memakai `PinInput` dari reka-ui). |

### Peer dependency opsional

Dipasang hanya kalau komponennya dipakai:

| Paket | Versi | Untuk komponen |
|---|---|---|
| [vee-validate](https://vee-validate.logaretm.com) + `@vee-validate/zod` | `^4.15` | `Form`, `DynamicForm`: state form, error per field, submit. |
| [zod](https://zod.dev) | `^3.25` | Skema validasi. Satu skema dipakai form dan service API (`studentPayloadSchema`). |
| [@tiptap/vue-3](https://tiptap.dev) + `starter-kit`, `pm`, `extension-placeholder` | `^3.35` | `RichTextEditor`. |
| [@unovis/vue](https://unovis.dev) + `@unovis/ts` | `^1.8` | `Chart` (line, bar, area, donut). |
| [shiki](https://shiki.style) | `^4.6` | `CodeBlock` dengan syntax highlight. |

## Starter admin dan CMS (Nuxt)

| Paket | Versi | Dipakai untuk |
|---|---|---|
| [@tanstack/vue-query](https://tanstack.com/query) | `^5.108` | Data dari server: cache per query key, loading/error, refetch saat filter berubah, `keepPreviousData` untuk pagination, invalidasi setelah mutation, hydrate SSR. |
| [pinia](https://pinia.vuejs.org) + `@pinia/nuxt` | `^4.1` / `^1.0` | State global yang bukan data server, misalnya sesi login (`useAuthStore`: token + user di cookie). |
| [msw](https://mswjs.io) | `^3.0` | Mock API. Handler di `layers/<modul>/mocks` dipakai di browser, saat SSR (lewat route Nuxt), dan di tes. Matikan dengan `NUXT_MOCK=false`. |
| [vitest](https://vitest.dev) | `^5.1` | Test runner (`pnpm test`). |
| [@nuxt/test-utils](https://nuxt.com/docs/getting-started/testing) | `^4.5` | Menjalankan tes di environment Nuxt (auto-import, `$fetch`). |
| [happy-dom](https://github.com/capricorn86/happy-dom) | `^21` | DOM ringan untuk tes. |
| [@vue/test-utils](https://test-utils.vuejs.org) | `^2.6` | Mount komponen di tes. |
| [sanitize-html](https://github.com/apostrophecms/sanitize-html) | `^2.17` | Hanya `nuxt-cms`: membersihkan HTML berita sebelum disimpan. |

`vue-starter` memakai paket inti yang sama tanpa Nuxt, Pinia, TanStack Query, dan MSW: sesi di `useAuth()` (localStorage), fetch dengan `useAsync`, mock di `src/api/mock.ts`.

## Tooling repo

| Alat | Versi | Dipakai untuk |
|---|---|---|
| [pnpm](https://pnpm.io) | `10` | Package manager dan workspace (`packages/*`, `apps/*`, `templates/*`). |
| Node.js | `>=22.19` | Runtime (CI memakai Node 24). |
| [VitePress](https://vitepress.dev) | `^1.6` | Situs dokumentasi ini. Juga membuat referensi API skill AI. |
| [Storybook](https://storybook.js.org) | `^11` | Katalog komponen dan block, dibuat dari contoh di docs. |
| [vue-tsc](https://github.com/vuejs/language-tools) | `^3.4` | Typecheck paket. |
| jsdom + Vitest | — | Tes komponen paket `@unuy/vue`. |
