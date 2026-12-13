---
description: Every dependency of UNUY UI and its starters (Vue, Nuxt, Tailwind v4, reka-ui, vee-validate, zod, Pinia, TanStack Query, MSW, Vitest) with its version and role.
---

# Tech Stack

Everything UNUY UI and its starters use, with versions and the reason for each. Versions follow the repo's `package.json`; a `^` means newer minor/patch versions work too.

## Summary

| Layer | Choice |
|---|---|
| Framework | Vue 3 (Composition API, `<script setup lang="ts">`) · Nuxt 4 · strict TypeScript |
| Styling | Tailwind CSS v4 + UNU tokens (`@unuy/tokens`) |
| Components | shadcn-vue (New York style) on top of reka-ui, tuned to the UNU design system |
| Forms | vee-validate + zod |
| Server data | TanStack Query (cache, loading, refetch) + `$fetch` |
| Global state | Pinia |
| Tables | TanStack Table |
| API mocks & tests | MSW + Vitest |
| Tooling | pnpm · Vite · VitePress (docs) · Storybook |

## Core

| Package | Version | Used for |
|---|---|---|
| [vue](https://vuejs.org) | `^3.5` | The UI framework. Every component uses the Composition API. |
| [nuxt](https://nuxt.com) | `^4.2` | The Nuxt starters: SSR, file-based routing, auto-imports, [layers](./starters#folder-structure). The `@unuy/vue/nuxt` module registers every component with the `Ui` prefix. |
| [typescript](https://www.typescriptlang.org) | `^5.9` | Types for props, emits and APIs. `vue-tsc` for typechecking. |
| [vite](https://vite.dev) | `^7` / `^8` | Bundler for the package, vue-starter, docs and Storybook. |
| [vue-router](https://router.vuejs.org) | `^4.6` | Routing in vue-starter (Nuxt uses it under the hood). |

## Styling

| Package | Version | Used for |
|---|---|---|
| [tailwindcss](https://tailwindcss.com) + `@tailwindcss/vite` | `^4.1` | Utility CSS. The theme is written with `@theme` in CSS, no `tailwind.config.js`. |
| `@unuy/tokens` | `0.2` | UNU tokens: the `unu-50…950` green scale, gold, landing, semantic tokens (`primary`, `success`, `warning`, …), radius, dark mode via `.dark`. See [Theming & Tokens](./theming). |
| [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) | `^1.4` | Enter/leave animations for dialogs, popovers, sheets. |
| [class-variance-authority](https://cva.style) | `^0.7` | Component variants (`variant`, `size`) in Button, Badge, Alert, Tabs. |
| [cn](https://www.npmjs.com/package/cn) | `^0.5` | Merges Tailwind classes without conflicts (`cn('px-2', props.class)`). |

## Components

| Package | Version | Used for |
|---|---|---|
| [reka-ui](https://reka-ui.com) | `^2.12` | Accessible headless primitives (keyboard, focus, ARIA): Dialog, Select, Popover, Tabs, Combobox, Calendar and more. |
| [shadcn-vue](https://www.shadcn-vue.com) | (code copied in) | The component base. Its API is kept, so shadcn-vue examples still work. |
| [@vueuse/core](https://vueuse.org) | `^15` | Reactive utilities (`useMediaQuery`, `useDebounceFn`, `useResizeObserver`). |
| [@lucide/vue](https://lucide.dev) | `^1` | Icons. Import one at a time: `import { Plus } from '@lucide/vue'`. |
| [@tanstack/vue-table](https://tanstack.com/table) | `^8.21` | The `DataTable` engine: sorting, pagination, row selection, frozen columns. |
| [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/) | `^3.12` | Dates in `Calendar`, `DatePicker`, `DateRangePicker` (time zones and the `id-ID` locale). |
| [embla-carousel-vue](https://www.embla-carousel.com) | `^8.6` | `Carousel`, `GalleryCarousel`, `QuoteCarousel`. |
| [vue-sonner](https://vue-sonner.vercel.app) | `^2.1` | Toasts: `toast.success('Tersimpan')`. |
| [vue-input-otp](https://vue-input-otp.vercel.app) | `^0.4` | The `InputOtp` component (`OtpForm` uses reka-ui's `PinInput`). |

### Optional peer dependencies

Install them only when you use the component:

| Package | Version | For |
|---|---|---|
| [vee-validate](https://vee-validate.logaretm.com) + `@vee-validate/zod` | `^4.15` | `Form`, `DynamicForm`: form state, per-field errors, submit. |
| [zod](https://zod.dev) | `^3.25` | Validation schemas. One schema serves the form and the API service (`studentPayloadSchema`). |
| [@tiptap/vue-3](https://tiptap.dev) + `starter-kit`, `pm`, `extension-placeholder` | `^3.35` | `RichTextEditor`. |
| [@unovis/vue](https://unovis.dev) + `@unovis/ts` | `^1.8` | `Chart` (line, bar, area, donut). |
| [shiki](https://shiki.style) | `^4.6` | `CodeBlock` with syntax highlighting. |

## Admin and CMS starters (Nuxt)

| Package | Version | Used for |
|---|---|---|
| [@tanstack/vue-query](https://tanstack.com/query) | `^5.108` | Server data: cache per query key, loading/error, refetch when filters change, `keepPreviousData` for pagination, invalidation after mutations, SSR hydration. |
| [pinia](https://pinia.vuejs.org) + `@pinia/nuxt` | `^4.1` / `^1.0` | Global state that is not server data, such as the login session (`useAuthStore`: token + user in a cookie). |
| [msw](https://mswjs.io) | `^3.0` | API mocks. The handlers in `layers/<module>/mocks` run in the browser, during SSR (through a Nuxt route) and in tests. Turn them off with `NUXT_MOCK=false`. |
| [vitest](https://vitest.dev) | `^5.1` | Test runner (`pnpm test`). |
| [@nuxt/test-utils](https://nuxt.com/docs/getting-started/testing) | `^4.5` | Runs tests in a Nuxt environment (auto-imports, `$fetch`). |
| [happy-dom](https://github.com/capricorn86/happy-dom) | `^21` | A light DOM for tests. |
| [@vue/test-utils](https://test-utils.vuejs.org) | `^2.6` | Mounts components in tests. |
| [sanitize-html](https://github.com/apostrophecms/sanitize-html) | `^2.17` | `nuxt-cms` only: cleans article HTML before it is saved. |

`vue-starter` uses the same core packages without Nuxt, Pinia, TanStack Query and MSW: the session lives in `useAuth()` (localStorage), fetching uses `useAsync`, mocks are in `src/api/mock.ts`.

## Repo tooling

| Tool | Version | Used for |
|---|---|---|
| [pnpm](https://pnpm.io) | `10` | Package manager and workspace (`packages/*`, `apps/*`, `templates/*`). |
| Node.js | `>=22.19` | Runtime (CI uses Node 24). |
| [VitePress](https://vitepress.dev) | `^1.6` | This documentation site. It also builds the AI skill's API reference. |
| [Storybook](https://storybook.js.org) | `^11` | Component and block catalog, built from the examples in the docs. |
| [vue-tsc](https://github.com/vuejs/language-tools) | `^3.4` | Typechecks the package. |
| jsdom + Vitest | — | Component tests of the `@unuy/vue` package. |
