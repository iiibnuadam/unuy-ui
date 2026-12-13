# Starters / Boilerplate

There are four starters. Each runs right away because it holds a sample app, not an empty template, so the usual patterns already have an example to copy.

## Pick a starter

| To build | Starter | Sample contents |
|---|---|---|
| An admin app / internal system | [`nuxt-starter`](#nuxt-4) | Student records: login, dashboard, CRUD, detail, settings |
| The same, without Nuxt (Vite SPA) | [`vue-starter`](#vue-3-vite) | The same app, router + manual imports |
| A product landing page or campus / PMB site | [`nuxt-landing`](#landing-page) | Product page + PMB page, contact form, SEO |
| A CMS / news portal | [`nuxt-cms`](#cms-news-portal) | Admin writes articles (draft/published) + public site |

::: code-group

```bash [pnpm]
pnpx create-unuy-ui-app@latest
```

```bash [npm]
npx create-unuy-ui-app@latest
```

```bash [yarn]
yarn create unuy-ui-app
```

```bash [bun]
bunx create-unuy-ui-app@latest
```

:::

The command asks for a folder name, the starter and the package manager (default **pnpm**), then installs the dependencies. You can also skip the questions (add `--pm npm|yarn|bun` if you don't use pnpm):

::: code-group

```bash [pnpm]
pnpx create-unuy-ui-app@latest my-app --template nuxt-cms --install
```

```bash [npm]
npx create-unuy-ui-app@latest my-app --template nuxt-cms --install
```

```bash [yarn]
yarn create unuy-ui-app my-app --template nuxt-cms --install
```

```bash [bun]
bunx create-unuy-ui-app@latest my-app --template nuxt-cms --install
```

:::

Without the CLI, take it straight from GitHub: `npx giget@latest gh:iiibnuadam/unuy-ui/templates/<starter> my-app`.

::: tip Demo login (admin & CMS starters)
Any email, password **`unu`**.
:::

::: tip Using an AI agent?
Install the [`unuy-ui` skill](./ai-agents#_1-install-the-unuy-ui-skill) so the agent picks the right starter and follows its patterns.
:::

## Admin starter features (nuxt-starter / vue-starter)

| Feature | Example in the starter |
|---|---|
| Login + protected pages | login page, session (token + user), redirect to `/login?redirect=…`, logout |
| Layouts | dashboard (sidebar + navbar + breadcrumb + ⌘K), auth, error page |
| Dashboard | 4 `StatCard`s + a "Recently added" table |
| CRUD list | study program filter, debounced search, server pagination, loading / error / empty / not found |
| Add & edit | `DynamicForm` dialog + zod validation |
| Delete | `useConfirm` → toast → table refresh |
| Detail | `HeaderDetail` + tabs (Profile / History with `Timeline`) |
| Settings | `SettingsLayout` + `SettingsRow` + `Switch` |
| API | one entry point (base URL, token, error toast, 401 → logout) + a **mock API** so it runs without a backend |
| Structure (Nuxt) | every page in `app/pages`, each module's logic in its own `layers/` folder, data through TanStack Query, zod schemas, Vitest tests |

## Nuxt 4

::: code-group

```bash [pnpm]
pnpx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-starter my-app
```

```bash [npm]
npx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-starter my-app
```

```bash [yarn]
yarn dlx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-starter my-app
```

```bash [bun]
bunx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-starter my-app
```

:::

### Folder structure

The Nuxt starter uses [Nuxt Layers](https://nuxt.com/docs/guide/going-further/layers), the same way SIAKAD does: **every page and layout lives in `app/`**, so all routes are in one place, and the logic of each module (components, data, services, mocks, tests) lives in its own folder in `layers/`. Every folder in `layers/` loads automatically (no `extends`).

```
my-app/
├─ app/                              # top layer: theme, menu, layouts and EVERY page (all routes)
│  ├─ app.vue                        # root: <NuxtLayout> + Toaster + ConfirmDialogProvider
│  ├─ app.config.ts                  # app name, start page (home), sidebar menu
│  ├─ error.vue                      # 404 / 500 page (<UiErrorPage>)
│  ├─ assets/css/main.css            # Tailwind v4 + @unuy/vue/style.css + @source layers
│  ├─ layouts/                       # dashboard.vue (<UiAppShell>), auth.vue (<UiAuthLayout>)
│  └─ pages/
│     ├─ index.vue                   # /                    → redirects to /dashboard
│     ├─ login.vue                   # /login
│     └─ dashboard/
│        ├─ index.vue                # /dashboard           → StatCards + latest table
│        ├─ settings.vue             # /dashboard/settings
│        └─ students/                # index.vue (list + filter + CRUD), [id].vue (detail)
│
├─ layers/
│  ├─ base/                          # FOUNDATION: used by every module, never imports a module
│  │  ├─ services/api.ts             # api(): base URL + Bearer token + toast error + 401 → logout
│  │  ├─ services/auth.service.ts    # login()
│  │  ├─ stores/useAuthStore.ts      # Pinia: token + user in a cookie, login(), logout()
│  │  ├─ middleware/auth.global.ts   # not signed in → /login?redirect=…  (skip: definePageMeta({ public: true }))
│  │  ├─ plugins/vue-query.ts        # TanStack Query + SSR hydrate
│  │  ├─ schemas/ · types/ · utils/  # loginPayloadSchema, Paginated<T>, formatDate()
│  │  ├─ mocks/                      # login handler + MSW setup for Vitest
│  │  └─ server/api/[...].ts         # MOCK API: /api/** answered by the MSW handlers in layers/*/mocks
│  │
│  └─ students/                      # MODULE: everything about students, depends only on base
│     ├─ components/StudentFormDialog.vue
│     ├─ composables/                # useStudentList, useStudent, useStudentStats, useStudentMutation
│     ├─ services/student.service.ts # list / stats / get / create / update / remove → satu fungsi per endpoint
│     ├─ schemas/student.schema.ts   # zod: API payload contract (PRODI, studentPayloadSchema)
│     ├─ types/student.type.ts       # Student, StudentListParams, StudentStats
│     ├─ utils/student.ts            # STUDENT_STATUS (label + badge color), auto-imported
│     ├─ mocks/                      # data.ts (36 students in memory) + handlers.ts (MSW)
│     └─ __tests__/                  # schema + service tests (run against the same mock handlers)
│
├─ nuxt.config.ts                    # @unuy/vue/nuxt module, titleTemplate, runtimeConfig.public.apiBase
├─ vitest.config.ts                  # pnpm test
├─ index.d.ts                        # definePageMeta types: breadcrumbs, public
├─ .env.example                      # NUXT_PUBLIC_API_BASE, NUXT_MOCK
├─ AGENTS.md                         # rules for AI agents (CLAUDE.md points here)
└─ package.json
```

Two rules keep this structure tidy:

1. **Pages in `app/`, logic in `layers/`.** `app/pages` holds every route, so the URL map of the whole app is one folder. A page stays thin: it calls the module's composables and renders UNUY UI components. Everything else about Students (components, composables, services, schemas, types, mocks, tests) lives in `layers/students`. Removing a module means removing its layer and its pages folder.
2. **Modules depend only on `base`.** `base` never imports from a module, and modules don't import from each other.

### Data flow

```
halaman → composable (TanStack Query) → service → api() dari base
```

- A **service** is a plain object, one function per endpoint. Only composables call it; pages never write URLs.
- A **composable** wraps the service with TanStack Query: cache, loading, refetching when filters change, and the previous page stays visible while the next one loads.
- **Mutations** (`create`, `update`, `remove`) invalidate the `['students']` key, so the list, detail and stats update too.

```ts
// layers/students/services/student.service.ts
export const studentService = {
  list: (params: StudentListParams) => api<Paginated<Student>>('/students', { query: params }),
  get: (id: number) => api<Student>(`/students/${id}`),
  create: (body: StudentPayload) => api<Student>('/students', { method: 'POST', body }),
  // …update, remove
}

// layers/students/composables/useStudentList.ts
export const studentListQuery = (params: StudentListParams) => queryOptions({
  queryKey: ['students', 'list', params],
  queryFn: () => studentService.list(params),
  placeholderData: keepPreviousData,
})
export function useStudentList(params: MaybeRefOrGetter<StudentListParams>) {
  return useQuery(computed(() => studentListQuery(toValue(params))))
}
```

On the page, parameters are passed as getters, so the query reruns every time a filter changes:

```ts
// app/pages/dashboard/students/index.vue
const page = ref(1)
const q = ref('')
const { data, isFetching, error, refetch } = useStudentList(() => ({ page: page.value, pageSize: 10, q: q.value }))
const { remove } = useStudentMutation()
```

```vue
<UiDataTable
  v-model:page="page" manual
  :columns="columns" :data="data?.data ?? []" :total="data?.total ?? 0"
  :loading="isFetching" :error="error?.message" :search-active="!!q"
  @retry="refetch()"
/>
```

::: tip Queries run in the browser
Admin pages are fine as above. Public pages that must be in the server HTML (SEO) wait for their data first: `const { data, suspense } = usePublishedPostList(...); await suspense()`. The CMS starter has an example.
:::

### Login flow

1. `layers/base/middleware/auth.global.ts` runs before every page. Without a token, the user is sent to `/login?redirect=/target-page`.
2. `app/pages/login.vue` calls `useAuthStore().login()`, which sends `POST /api/auth/login`. The token and user are stored in a cookie, so the session survives a reload and is readable during SSR.
3. After login the user goes back to `redirect`, or to `app.home` in `app.config.ts` when there is none.
4. The user menu in the navbar calls `logout()`. A `401` API response also logs out automatically (see `services/api.ts`).

```ts
// a page that needs no login
definePageMeta({ layout: 'auth', public: true })
```

### Mock API and tests

Until the backend is ready, `/api/**` is answered by the [MSW](https://mswjs.io) handlers in `layers/<module>/mocks/handlers.ts`. The same handlers serve three places: the browser (through the Nuxt route `layers/base/server/api/[...].ts`), SSR and Vitest. There is no service worker.

```ts
// layers/students/mocks/handlers.ts
export const handlers = [
  http.get(`${API}/students`, ({ request }) => { /* filter + paginate db.students */ }),
  http.post(`${API}/students`, async ({ request }) => { /* validasi studentPayloadSchema, simpan */ }),
]
```

```bash
pnpm test        # Vitest: layers/**/__tests__/*.test.ts
```

Service tests call the real service against the mock handlers, so the tests check the API contract too:

```ts
// layers/students/__tests__/student.service.test.ts
const res = await studentService.list({ prodi: 'Farmasi', q: 'nadia' })
expect(res.data.every(s => s.prodi === 'Farmasi' && s.name.includes('Nadia'))).toBe(true)
```

### Switch to the real backend

1. Fill in `.env`:
   ```bash
   NUXT_PUBLIC_API_BASE=https://api.unu-jogja.ac.id/v1
   NUXT_MOCK=false
   ```
2. Make sure the backend endpoints have the same shape: lists return `{ data, total }` and errors return `{ message }`. If they differ, change only the module's service; composables and pages stay untouched.
3. Keep the `mocks/` folder: the tests still use it.

### Example: adding a new module (Lecturers)

Copy `layers/students` to `layers/lecturers` and `app/pages/dashboard/students` to `app/pages/dashboard/lecturers`, then change their contents:

**1. Schema + types**:

```ts
// layers/lecturers/schemas/lecturer.schema.ts
import { z } from 'zod'
export const lecturerPayloadSchema = z.object({
  nidn: z.string().regex(/^\d{10}$/, 'NIDN harus 10 digit'),
  name: z.string().min(3),
  prodi: z.string().min(1, 'Pilih program studi'),
})
export type LecturerPayload = z.infer<typeof lecturerPayloadSchema>
```

```ts
// layers/lecturers/types/lecturer.type.ts
import type { LecturerPayload } from '../schemas/lecturer.schema'
export interface Lecturer extends LecturerPayload { id: number }
export interface LecturerListParams { page?: number, q?: string }
```

**2. Service + composable**:

```ts
// layers/lecturers/services/lecturer.service.ts
import type { Paginated } from '#layers/base/types/api.type'
import { api } from '#layers/base/services/api'
export const lecturerService = {
  list: (params: LecturerListParams) => api<Paginated<Lecturer>>('/lecturers', { query: params }),
  create: (body: LecturerPayload) => api<Lecturer>('/lecturers', { method: 'POST', body }),
}
```

```ts
// layers/lecturers/composables/useLecturerList.ts
export function useLecturerList(params: MaybeRefOrGetter<LecturerListParams>) {
  return useQuery(computed(() => ({
    queryKey: ['lecturers', 'list', toValue(params)],
    queryFn: () => lecturerService.list(toValue(params)),
    placeholderData: keepPreviousData,
  })))
}
```

**3. Page** `app/pages/dashboard/lecturers/index.vue`:

```vue
<script setup lang="ts">
import type { ColumnDef } from '@unuy/vue/data-table'
import type { Lecturer } from '../../../types/lecturer.type'
import { Plus, UserRound } from '@lucide/vue'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Dosen' }] })

const page = ref(1)
const q = ref('')
const { data, isFetching, error, refetch } = useLecturerList(() => ({ page: page.value, q: q.value }))

const columns: ColumnDef<Lecturer>[] = [
  { accessorKey: 'nidn', header: 'NIDN' },
  { accessorKey: 'name', header: 'Nama' },
  { accessorKey: 'prodi', header: 'Program Studi' },
]
</script>

<template>
  <UiPageHeader title="Dosen" description="Kelola data dosen" :icon="UserRound">
    <template #actions><UiButton><Plus /> Tambah</UiButton></template>
  </UiPageHeader>
  <UiSearchInput v-model="q" :debounce="300" class="mb-4" />
  <UiDataTable v-model:page="page" manual :columns="columns" :data="data?.data ?? []" :total="data?.total ?? 0"
               :loading="isFetching" :error="error?.message" :search-active="!!q" @retry="refetch()" />
</template>
```

**4. Menu**: add an item in `app/app.config.ts`. The active item follows the URL, including child pages such as `/dashboard/lecturers/5`.

```ts
{ label: 'Akademik', items: [
  { title: 'Mahasiswa', to: '/dashboard/students', icon: GraduationCap },
  { title: 'Dosen', to: '/dashboard/lecturers', icon: UserRound },
] },
```

**5. Mock**: change `layers/lecturers/mocks/handlers.ts` to the `/lecturers` endpoints. The mock route finds it on its own.

::: tip Nuxt conventions that often confuse
- `composables/` and `utils/` in every layer are auto-imported. `services/`, `schemas/`, `types/` and `stores/` are imported by path (`#layers/base/services/api`, `#layers/students/types/student.type`).
- A component in `layers/students/components/StudentFormDialog.vue` is used as `<StudentFormDialog>`. Prefix it with the module name to avoid clashes.
- Tailwind only scans `app/`, so `main.css` adds `@source "../../../layers";`. Don't remove it.
- UNUY UI components are written `<UiButton>` in templates, but in `h()` (table cells) they must be imported: `import { Badge } from '@unuy/vue/badge'`.
- `breadcrumbs` are set in each page's `definePageMeta`, and the layout reads them from `route.meta`.
:::

## Vue 3 + Vite

::: code-group

```bash [pnpm]
pnpx giget@latest gh:iiibnuadam/unuy-ui/templates/vue-starter my-app
```

```bash [npm]
npx giget@latest gh:iiibnuadam/unuy-ui/templates/vue-starter my-app
```

```bash [yarn]
yarn dlx giget@latest gh:iiibnuadam/unuy-ui/templates/vue-starter my-app
```

```bash [bun]
bunx giget@latest gh:iiibnuadam/unuy-ui/templates/vue-starter my-app
```

:::

The same app, without SSR or auto-imports: every component is imported by hand from `@unuy/vue/<name>`.

### Folder structure

```
my-app/
├─ src/
│  ├─ main.ts                        # createApp + router
│  ├─ App.vue                        # picks the layout from route.meta.layout + Toaster + ConfirmDialogProvider
│  ├─ router.ts                      # every route + meta (layout, breadcrumbs, public, title) + auth guard
│  ├─ nav.ts                         # app name + sidebar menu
│  ├─ assets/main.css                # Tailwind v4 + @unuy/vue/style.css
│  │
│  ├─ layouts/
│  │  ├─ DashboardLayout.vue         # <AppShell>: sidebar, navbar, breadcrumb, user menu + logout
│  │  └─ AuthLayout.vue              # <AuthLayout>
│  │
│  ├─ api/
│  │  ├─ client.ts                   # api(): base URL, token, JSON, toast error, 401 → logout
│  │  ├─ students.ts                 # studentApi.list / get / create / update / remove / stats
│  │  └─ mock.ts                     # fake in-memory backend; used when VITE_API_BASE is empty
│  │
│  ├─ composables/
│  │  ├─ useAuth.ts                  # token + user in localStorage, login(), logout(), loggedIn
│  │  └─ useAsync.ts                 # { data, loading, error, refresh } + refetch when filters change
│  │
│  ├─ components/
│  │  └─ students/
│  │     └─ StudentFormDialog.vue    # add/edit dialog (DynamicForm + zod)
│  │
│  ├─ types/index.ts                 # Student, StudentInput, Paginated<T>, AuthUser, Breadcrumb
│  ├─ utils/
│  │  ├─ student.ts                  # PRODI, STUDENT_STATUS, studentSchema (zod)
│  │  └─ format.ts                   # formatDate(), formatNumber()
│  │
│  └─ pages/
│     ├─ LoginPage.vue               # /login
│     ├─ DashboardPage.vue           # /dashboard
│     ├─ SettingsPage.vue            # /settings
│     ├─ NotFoundPage.vue            # 404
│     └─ students/
│        ├─ StudentListPage.vue      # /students
│        └─ StudentDetailPage.vue    # /students/:id
│
├─ vite.config.ts                    # plugin vue + tailwind, alias @ → src
├─ .env.example                      # VITE_API_BASE
├─ AGENTS.md
└─ package.json
```

### Routes + auth guard

```ts
// src/router.ts
{ path: '/students', component: () => import('@/pages/students/StudentListPage.vue'),
  meta: { title: 'Mahasiswa', breadcrumbs: [{ title: 'Akademik' }, { title: 'Mahasiswa' }] } },
{ path: '/login', component: () => import('@/pages/LoginPage.vue'),
  meta: { layout: 'auth', public: true } },

router.beforeEach((to) => {
  if (!to.meta.public && !useAuth().loggedIn.value) return { path: '/login', query: { redirect: to.fullPath } }
})
```

### Fetching data on a page

Vue has no `useAsyncData`, so the starter includes `useAsync` (about 30 lines). It handles loading, errors, refetching when filters change, and ignores stale responses:

```ts
const page = ref(1)
const q = ref('')
const { data, loading, error, refresh } = useAsync(
  () => studentApi.list({ page: page.value, q: q.value }),
  [page, q], // refetch when these change
)
```

### Switch to the real backend

```bash
# .env
VITE_API_BASE=https://api.unu-jogja.ac.id/v1
```

Then delete `src/api/mock.ts` and the `mockApi` lines in `client.ts`. If the backend's response shape differs, adjust `src/api/students.ts`.

### Adding a new module

The steps are the same as in Nuxt, with these file locations:
- types in `src/types/`
- API functions in `src/api/lecturers.ts`
- pages in `src/pages/lecturers/`
- routes in `src/router.ts`
- menu in `src/nav.ts`

## Landing page

::: code-group

```bash [pnpm]
pnpx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-landing my-app
```

```bash [npm]
npx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-landing my-app
```

```bash [yarn]
yarn dlx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-landing my-app
```

```bash [bun]
bunx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-landing my-app
```

:::

Two sample pages: `/` (product/app landing) and `/kampus` (PMB site style). **All text lives in `app/data/`** while pages only arrange blocks, so changing the content never touches a template.

```
my-app/
├─ app/
│  ├─ app.vue                        # <NuxtPage> + Toaster
│  ├─ error.vue                      # 404 / 500
│  ├─ assets/css/main.css
│  ├─ data/
│  │  ├─ product.ts                  # product page text: hero, features, pricing, FAQ, contact, footer
│  │  └─ campus.ts                   # campus page text: strengths, fees, scholarships, testimonials, gallery
│  └─ pages/
│     ├─ index.vue                   # /        → LandingNavbar, Hero, Stats, FeatureGrid, Testimoni, Pricing, FAQ, CTA, Kontak, Footer
│     └─ kampus.vue                  # /kampus  → CampusNavbar, CampusHero, CampusSection…, StickyCta, WhatsAppFab
├─ server/api/contact.post.ts        # POST /api/contact (zod validation) → connect to email / DB
├─ public/robots.txt
├─ nuxt.config.ts                    # titleTemplate, Philosopher font, prerenders / and /kampus
└─ AGENTS.md
```

Changing a page:

```ts
// app/data/product.ts — change the text here
hero: {
  badge: 'Semester Ganjil 2026/2027',
  title: 'Sistem akademik yang memudahkan seluruh sivitas',
  primary: { label: 'Mulai sekarang', href: '#kontak' },
},
```

```vue
<!-- app/pages/index.vue — add, remove or reorder blocks -->
<UiHeroSection v-bind="p.hero" />
<UiFeatureGrid id="fitur" title="Semua kebutuhan akademik di satu tempat" :features="p.features" />
<UiContactSection id="kontak" v-bind="p.contact" :loading="sending" @submit="sendContact" />
```

- The navbar link `#fitur` goes to the block with `id="fitur"`.
- Every page calls `useSeoMeta({ title, description })`.
- Static hosting: run `pnpm generate`. The contact form needs a server, so use `pnpm build` for it.
- The full block list: [Landing](/blocks/landing) and [Campus](/blocks/campus).

### Two languages (Indonesian + English)

`create-unuy-ui-app` asks **"Dua bahasa (Indonesia + English)?"** when you pick the landing page (or pass `--i18n` / `--no-i18n`). Yes sets up [@nuxtjs/i18n](https://i18n.nuxtjs.org):

- Indonesian stays the default at `/` and `/kampus`; English is at `/en` and `/en/kampus` (`prefix_except_default`). Both are prerendered.
- English copy lives in `app/data/en/product.ts` and `app/data/en/campus.ts`, with the same shape as the Indonesian files (TypeScript flags a missing key). `useContent()` picks the file for the current locale.
- An **EN / ID** switch sits in both navbars (`LocaleSwitch.vue`, through the navbar `actions` slot).
- `<html lang>`, `hreflang` alternates and `og:locale` come from `useLocaleHead()` in `app.vue`. Set `NUXT_PUBLIC_I18N_BASE_URL=https://your-domain` in `.env` (the starter ships a `.env.example`) so the alternates are absolute URLs.

```bash
pnpx create-unuy-ui-app@latest my-site --template nuxt-landing --i18n
```

With giget the template arrives with a `_bilingual/` folder: delete it for one language, or copy it over the project (`cp -R _bilingual/. . && rm -rf _bilingual`) and add `@nuxtjs/i18n` for two.

## CMS / news portal

::: code-group

```bash [pnpm]
pnpx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-cms my-app
```

```bash [npm]
npx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-cms my-app
```

```bash [yarn]
yarn dlx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-cms my-app
```

```bash [bun]
bunx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-cms my-app
```

:::

Two parts in one app:
- The **public site** at `/` and `/berita/:slug`, open to everyone. Only published articles show.
- The **admin** at `/admin/**`, behind login. Articles are written with a rich text editor, saved as drafts, then published.

The structure is the same as [nuxt-starter](#folder-structure): pages and layouts in `app/`, `layers/base` identical, and the articles module's logic in `layers/posts`.

```
my-app/
├─ app/
│  ├─ app.config.ts                  # site name, admin start page, admin menu
│  ├─ assets/css/main.css            # + article body styles (.article-body)
│  ├─ layouts/                       # public.vue (site header + footer), dashboard.vue, auth.vue
│  └─ pages/
│     ├─ index.vue                   # /                  → article list (filters ?kategori=, ?page=), public
│     ├─ login.vue                   # /login
│     ├─ berita/[slug].vue           # /berita/judul-x    → article + SEO (og:image from the cover), public
│     └─ admin/
│        ├─ index.vue                # /admin             → redirects to /admin/posts
│        └─ posts/
│           ├─ index.vue             # table: All/Published/Draft tabs, category filter, search, delete
│           ├─ new.vue               # write a new article
│           └─ [id].vue              # edit an article
├─ layers/
│  ├─ base/                          # same as nuxt-starter: api(), auth store + middleware, mock route
│  └─ posts/
│     ├─ components/PostEditor.vue   # <PostEditor>: EditorLayout + RichTextEditor + kategori/ringkasan/tag/sampul
│     ├─ composables/                # admin: usePostList, usePost · publik: usePublishedPostList, usePublishedPost · usePostMutation
│     ├─ services/post.service.ts    # admin: /posts (semua status) · publik: /public/posts (hanya terbit)
│     ├─ schemas/post.schema.ts      # CATEGORIES, postPayloadSchema (zod)
│     ├─ types/post.type.ts          # Post, PostListParams
│     ├─ utils/post.ts               # POST_STATUS, slugify(), auto-import
│     ├─ mocks/                      # data.ts (berita + uniqueSlug + cleanHtml) · handlers.ts (draf → 404 di endpoint publik)
│     └─ __tests__/                  # skema + service (HTML dibersihkan, draf tidak bocor)
└─ …                                 # nuxt.config.ts, vitest.config.ts, index.d.ts, .env.example, AGENTS.md
```

Public pages wait for data before rendering (`await suspense()`), so article content is in the server HTML for search engines and link previews. Admin pages use the plain composables.

Writing an article:
1. Open **Tulis Berita** (write), fill in the title (the slug is generated), the body, then pick a category.
2. **Simpan Draf** saves it without showing it on the public site.
3. **Terbitkan** (publish) asks for confirmation first. Once published, the publish date is set and the article appears on `/` right away.
4. **Jadikan Draf** takes it back off the public site.

::: warning Article content security
Article bodies are HTML from the editor. The mock API cleans it on save (`cleanHtml` in `layers/posts/mocks/data.ts`), and the public page renders it with `v-html`. When you move to your own backend, make sure it also **sanitizes the HTML** and **never sends drafts** through public endpoints.
:::

To add another content type (say, Events): copy `layers/posts` to `layers/agenda`, rename it and its query keys, then add a menu item in `app.config.ts`.

## Pages ready to copy

More complete pages (landing page, campus, editor) are in [Templates](/templates/).

## Converting an existing project

- From `unu-design-system` (Nuxt layer): [migration guide](./migrate-from-layer).
- From React / vibe-coded output: [conversion guide](./convert-from-react).
