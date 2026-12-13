# Starter / Boilerplate

Ada empat starter. Semuanya langsung jalan karena berisi aplikasi contoh, bukan template kosong, jadi pola yang biasa dipakai sudah ada contohnya dan tinggal ditiru.

## Pilih starter

| Mau bikin | Starter | Isi contoh |
|---|---|---|
| Aplikasi admin / sistem internal | [`nuxt-starter`](#nuxt-4) | Data Mahasiswa: login, dashboard, CRUD, detail, pengaturan |
| Sama, tanpa Nuxt (SPA Vite) | [`vue-starter`](#vue-3-vite) | Aplikasi yang sama, router + import manual |
| Landing page produk atau situs kampus / PMB | [`nuxt-landing`](#landing-page) | Halaman produk + halaman PMB, form kontak, SEO |
| CMS / portal berita | [`nuxt-cms`](#cms-portal-berita) | Admin tulis berita (draf/terbit) + situs publik |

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

Perintah ini menanyakan nama folder, starter yang mau dipakai, dan package manager (default **pnpm**), lalu memasang dependencies. Bisa juga langsung tanpa pertanyaan (tambah `--pm npm|yarn|bun` kalau tidak pakai pnpm):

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

Tanpa CLI, ambil langsung dari GitHub: `npx giget@latest gh:iiibnuadam/unuy-ui/templates/<starter> my-app`.

::: tip Login demo (starter admin & CMS)
Email apa saja, password **`unu`**.
:::

::: tip Pakai AI agent?
Pasang [skill `unuy-ui`](./ai-agents#_3-pasang-skill-unuy-ui) supaya agent memilih starter yang tepat dan mengikuti polanya.
:::

## Fitur starter admin (nuxt-starter / vue-starter)

| Fitur | Contoh di starter |
|---|---|
| Login + proteksi halaman | halaman login, sesi (token + user), redirect ke `/login?redirect=…`, logout |
| Layout | dashboard (sidebar + navbar + breadcrumb + ⌘K), auth, halaman error |
| Dashboard | 4 `StatCard` + tabel "Baru ditambahkan" |
| CRUD list | filter prodi, pencarian (debounce), pagination dari server, loading / error / kosong / tidak ditemukan |
| Tambah & ubah | dialog `DynamicForm` + validasi zod |
| Hapus | `useConfirm` → toast → refresh tabel |
| Detail | `HeaderDetail` + tabs (Biodata / Riwayat dengan `Timeline`) |
| Pengaturan | `SettingsLayout` + `SettingsRow` + `Switch` |
| API | satu pintu (base URL, token, error toast, 401 → logout) + **mock API** supaya jalan tanpa backend |
| Struktur (Nuxt) | semua halaman di `app/pages`, logika tiap modul di foldernya sendiri di `layers/`, data lewat TanStack Query, skema zod, tes Vitest |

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

### Struktur folder

Starter Nuxt memakai [Nuxt Layers](https://nuxt.com/docs/guide/going-further/layers) dengan pola yang sama seperti SIAKAD: **semua halaman dan layout ada di `app/`**, jadi seluruh route terlihat di satu tempat, sedangkan logika tiap modul (komponen, data, service, mock, tes) ada di foldernya sendiri di `layers/`. Semua folder di `layers/` otomatis dimuat (tanpa `extends`).

```
my-app/
├─ app/                              # lapisan paling atas: tema, menu, layout, dan SEMUA halaman (semua route)
│  ├─ app.vue                        # root: <NuxtLayout> + Toaster + ConfirmDialogProvider
│  ├─ app.config.ts                  # nama aplikasi, halaman awal (home), menu sidebar
│  ├─ error.vue                      # halaman 404 / 500 (<UiErrorPage>)
│  ├─ assets/css/main.css            # Tailwind v4 + @unuy/vue/style.css + @source layers
│  ├─ layouts/                       # dashboard.vue (<UiAppShell>), auth.vue (<UiAuthLayout>)
│  └─ pages/
│     ├─ index.vue                   # /                    → redirect ke /dashboard
│     ├─ login.vue                   # /login
│     └─ dashboard/
│        ├─ index.vue                # /dashboard           → StatCard + tabel terbaru
│        ├─ settings.vue             # /dashboard/settings
│        └─ students/                # index.vue (daftar + filter + CRUD), [id].vue (detail)
│
├─ layers/
│  ├─ base/                          # FONDASI: dipakai semua modul, tidak pernah import modul
│  │  ├─ services/api.ts             # api(): base URL + Bearer token + toast error + 401 → logout
│  │  ├─ services/auth.service.ts    # login()
│  │  ├─ stores/useAuthStore.ts      # Pinia: token + user di cookie, login(), logout()
│  │  ├─ middleware/auth.global.ts   # belum login → /login?redirect=…  (lewati: definePageMeta({ public: true }))
│  │  ├─ plugins/vue-query.ts        # TanStack Query + SSR hydrate
│  │  ├─ schemas/ · types/ · utils/  # loginPayloadSchema, Paginated<T>, formatDate()
│  │  ├─ mocks/                      # handler login + setup MSW untuk Vitest
│  │  └─ server/api/[...].ts         # MOCK API: /api/** dijawab handler MSW di layers/*/mocks
│  │
│  └─ students/                      # MODUL: semua tentang mahasiswa, hanya bergantung ke base
│     ├─ components/StudentFormDialog.vue
│     ├─ composables/                # useStudentList, useStudent, useStudentStats, useStudentMutation
│     ├─ services/student.service.ts # list / stats / get / create / update / remove → satu fungsi per endpoint
│     ├─ schemas/student.schema.ts   # zod: kontrak payload API (PRODI, studentPayloadSchema)
│     ├─ types/student.type.ts       # Student, StudentListParams, StudentStats
│     ├─ utils/student.ts            # STUDENT_STATUS (label + warna badge), auto-import
│     ├─ mocks/                      # data.ts (36 mahasiswa di memori) + handlers.ts (MSW)
│     └─ __tests__/                  # tes skema + service (jalan terhadap handler mock yang sama)
│
├─ nuxt.config.ts                    # modul @unuy/vue/nuxt, titleTemplate, runtimeConfig.public.apiBase
├─ vitest.config.ts                  # pnpm test
├─ index.d.ts                        # tipe definePageMeta: breadcrumbs, public
├─ .env.example                      # NUXT_PUBLIC_API_BASE, NUXT_MOCK
├─ AGENTS.md                         # aturan untuk AI agent (CLAUDE.md menunjuk ke sini)
└─ package.json
```

Dua aturan menjaga struktur ini tetap rapi:

1. **Halaman di `app/`, logika di `layers/`.** `app/pages` berisi semua route, jadi peta URL seluruh aplikasi ada di satu folder. Halaman dibuat tipis: memanggil composable modul dan merender komponen UNUY UI. Sisanya tentang Mahasiswa (komponen, composable, service, skema, type, mock, tes) ada di `layers/students`. Menghapus modul berarti menghapus layer-nya dan folder halamannya.
2. **Modul hanya bergantung ke `base`.** `base` tidak pernah import dari modul, dan modul tidak import dari modul lain.

### Alur data

```
halaman → composable (TanStack Query) → service → api() dari base
```

- **Service** adalah objek biasa, satu fungsi per endpoint. Hanya composable yang memanggilnya; halaman tidak pernah menulis URL.
- **Composable** membungkus service dengan TanStack Query: cache, loading, fetch ulang saat filter berubah, dan halaman sebelumnya tetap tampil selama halaman berikutnya dimuat.
- **Mutation** (`create`, `update`, `remove`) meng-invalidate key `['students']`, jadi list, detail, dan statistik ikut ter-update.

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

Di halaman, parameter diberikan sebagai getter, jadi query jalan ulang setiap kali filter berubah:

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

::: tip Query jalan di browser
Halaman admin cukup seperti di atas. Halaman publik yang harus ada di HTML server (SEO) menunggu datanya dulu: `const { data, suspense } = usePublishedPostList(...); await suspense()`. Contohnya ada di starter CMS.
:::

### Alur login

1. `layers/base/middleware/auth.global.ts` jalan sebelum setiap halaman. Kalau belum ada token, user diarahkan ke `/login?redirect=/halaman-tujuan`.
2. `app/pages/login.vue` memanggil `useAuthStore().login()`, yang mengirim `POST /api/auth/login`. Token dan user disimpan di cookie, jadi sesi tetap ada setelah reload dan tetap terbaca saat SSR.
3. Setelah login, user dikembalikan ke `redirect`, atau ke `app.home` di `app.config.ts` kalau tidak ada.
4. Menu user di navbar memanggil `logout()`. Response `401` dari API juga otomatis logout (lihat `services/api.ts`).

```ts
// halaman yang tidak perlu login
definePageMeta({ layout: 'auth', public: true })
```

### Mock API dan tes

Selama backend belum siap, `/api/**` dijawab oleh handler [MSW](https://mswjs.io) di `layers/<modul>/mocks/handlers.ts`. Handler yang sama dipakai di tiga tempat: di browser (lewat route Nuxt `layers/base/server/api/[...].ts`), saat SSR, dan di Vitest. Tidak ada service worker.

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

Tes service memanggil service asli terhadap handler mock, jadi tes ikut mengecek kontrak API:

```ts
// layers/students/__tests__/student.service.test.ts
const res = await studentService.list({ prodi: 'Farmasi', q: 'nadia' })
expect(res.data.every(s => s.prodi === 'Farmasi' && s.name.includes('Nadia'))).toBe(true)
```

### Pindah ke backend asli

1. Isi `.env`:
   ```bash
   NUXT_PUBLIC_API_BASE=https://api.unu-jogja.ac.id/v1
   NUXT_MOCK=false
   ```
2. Pastikan endpoint backend mengikuti bentuk yang sama: list mengembalikan `{ data, total }`, dan error mengembalikan `{ message }`. Kalau berbeda, cukup ubah service modulnya; composable dan halaman tidak perlu disentuh.
3. Simpan folder `mocks/`: tes tetap memakainya.

### Contoh: menambah modul baru (Dosen)

Salin `layers/students` ke `layers/lecturers` dan `app/pages/dashboard/students` ke `app/pages/dashboard/lecturers`, lalu ganti isinya:

**1. Skema + tipe**:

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

**3. Halaman** `app/pages/dashboard/lecturers/index.vue`:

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

**4. Menu**: tambahkan item di `app/app.config.ts`. Item aktif mengikuti URL, termasuk halaman turunan seperti `/dashboard/lecturers/5`.

```ts
{ label: 'Akademik', items: [
  { title: 'Mahasiswa', to: '/dashboard/students', icon: GraduationCap },
  { title: 'Dosen', to: '/dashboard/lecturers', icon: UserRound },
] },
```

**5. Mock**: ganti `layers/lecturers/mocks/handlers.ts` dengan endpoint `/lecturers`. Route mock menemukannya sendiri.

::: tip Konvensi Nuxt yang sering bikin bingung
- `composables/` dan `utils/` di setiap layer di-auto-import. `services/`, `schemas/`, `types/`, dan `stores/` di-import lewat path (`#layers/base/services/api`, `#layers/students/types/student.type`).
- Komponen di `layers/students/components/StudentFormDialog.vue` dipakai sebagai `<StudentFormDialog>`. Beri prefix nama modul supaya tidak bentrok.
- Tailwind hanya memindai `app/`, jadi `main.css` menambahkan `@source "../../../layers";`. Jangan dihapus.
- Komponen UNUY UI di template ditulis `<UiButton>`, tapi di `h()` (sel tabel) harus di-import: `import { Badge } from '@unuy/vue/badge'`.
- `breadcrumbs` diisi di `definePageMeta` masing-masing halaman, dan layout membacanya dari `route.meta`.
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

Isinya aplikasi yang sama, tanpa SSR dan tanpa auto-import: semua komponen di-import manual dari `@unuy/vue/<nama>`.

### Struktur folder

```
my-app/
├─ src/
│  ├─ main.ts                        # createApp + router
│  ├─ App.vue                        # pilih layout dari route.meta.layout + Toaster + ConfirmDialogProvider
│  ├─ router.ts                      # semua route + meta (layout, breadcrumbs, public, title) + auth guard
│  ├─ nav.ts                         # nama aplikasi + menu sidebar
│  ├─ assets/main.css                # Tailwind v4 + @unuy/vue/style.css
│  │
│  ├─ layouts/
│  │  ├─ DashboardLayout.vue         # <AppShell>: sidebar, navbar, breadcrumb, menu user + logout
│  │  └─ AuthLayout.vue              # <AuthLayout>
│  │
│  ├─ api/
│  │  ├─ client.ts                   # api(): base URL, token, JSON, toast error, 401 → logout
│  │  ├─ students.ts                 # studentApi.list / get / create / update / remove / stats
│  │  └─ mock.ts                     # backend palsu di memori; dipakai kalau VITE_API_BASE kosong
│  │
│  ├─ composables/
│  │  ├─ useAuth.ts                  # token + user di localStorage, login(), logout(), loggedIn
│  │  └─ useAsync.ts                 # { data, loading, error, refresh } + fetch ulang saat filter berubah
│  │
│  ├─ components/
│  │  └─ students/
│  │     └─ StudentFormDialog.vue    # dialog tambah/ubah (DynamicForm + zod)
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

### Route + auth guard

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

### Fetch data di halaman

Vue tidak punya `useAsyncData`, jadi starter menyertakan `useAsync` (sekitar 30 baris). Composable ini menangani loading, error, fetch ulang saat filter berubah, dan mengabaikan response lama:

```ts
const page = ref(1)
const q = ref('')
const { data, loading, error, refresh } = useAsync(
  () => studentApi.list({ page: page.value, q: q.value }),
  [page, q], // fetch ulang saat ini berubah
)
```

### Pindah ke backend asli

```bash
# .env
VITE_API_BASE=https://api.unu-jogja.ac.id/v1
```

Setelah itu hapus `src/api/mock.ts` beserta baris `mockApi` di `client.ts`. Kalau bentuk response backend berbeda, sesuaikan di `src/api/students.ts`.

### Menambah modul baru

Langkahnya sama dengan Nuxt, dengan lokasi file berikut:
- tipe di `src/types/`
- fungsi API di `src/api/lecturers.ts`
- halaman di `src/pages/lecturers/`
- route di `src/router.ts`
- menu di `src/nav.ts`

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

Dua contoh halaman: `/` (landing produk/aplikasi) dan `/kampus` (gaya situs PMB). **Semua teks ada di `app/data/`**, sedangkan halaman hanya menyusun block. Jadi mengganti isi tidak perlu menyentuh template.

```
my-app/
├─ app/
│  ├─ app.vue                        # <NuxtPage> + Toaster
│  ├─ error.vue                      # 404 / 500
│  ├─ assets/css/main.css
│  ├─ data/
│  │  ├─ product.ts                  # teks halaman produk: hero, fitur, harga, FAQ, kontak, footer
│  │  └─ campus.ts                   # teks halaman kampus: keunggulan, biaya, beasiswa, testimoni, galeri
│  └─ pages/
│     ├─ index.vue                   # /        → LandingNavbar, Hero, Stats, FeatureGrid, Testimoni, Pricing, FAQ, CTA, Kontak, Footer
│     └─ kampus.vue                  # /kampus  → CampusNavbar, CampusHero, CampusSection…, StickyCta, WhatsAppFab
├─ server/api/contact.post.ts        # POST /api/contact (validasi zod) → sambungkan ke email / DB
├─ public/robots.txt
├─ nuxt.config.ts                    # titleTemplate, font Philosopher, prerender / dan /kampus
└─ AGENTS.md
```

Mengubah halaman:

```ts
// app/data/product.ts — ganti teks di sini
hero: {
  badge: 'Semester Ganjil 2026/2027',
  title: 'Sistem akademik yang memudahkan seluruh sivitas',
  primary: { label: 'Mulai sekarang', href: '#kontak' },
},
```

```vue
<!-- app/pages/index.vue — tambah, hapus, atau urutkan block -->
<UiHeroSection v-bind="p.hero" />
<UiFeatureGrid id="fitur" title="Semua kebutuhan akademik di satu tempat" :features="p.features" />
<UiContactSection id="kontak" v-bind="p.contact" :loading="sending" @submit="sendContact" />
```

- Link navbar `#fitur` menuju block dengan `id="fitur"`.
- Setiap halaman memanggil `useSeoMeta({ title, description })`.
- Hosting statis: jalankan `pnpm generate`. Form kontak butuh server, jadi pakai `pnpm build`.
- Daftar block lengkap: [Landing](/id/blocks/landing) dan [Campus](/id/blocks/campus).

### Dua bahasa (Indonesia + English)

`create-unuy-ui-app` bertanya **"Dua bahasa (Indonesia + English)?"** saat kamu memilih landing page (atau pakai `--i18n` / `--no-i18n`). Kalau ya, [@nuxtjs/i18n](https://i18n.nuxtjs.org) langsung terpasang:

- Bahasa Indonesia tetap default di `/` dan `/kampus`; English di `/en` dan `/en/kampus` (`prefix_except_default`). Keduanya di-prerender.
- Teks English ada di `app/data/en/product.ts` dan `app/data/en/campus.ts`, dengan bentuk yang sama seperti file Indonesia (TypeScript menandai key yang hilang). `useContent()` memilih file sesuai bahasa aktif.
- Tombol **EN / ID** ada di kedua navbar (`LocaleSwitch.vue`, lewat slot `actions` navbar).
- `<html lang>`, link `hreflang`, dan `og:locale` dibuat `useLocaleHead()` di `app.vue`. Isi `NUXT_PUBLIC_I18N_BASE_URL=https://domain-kamu` di `.env` (starter menyertakan `.env.example`) agar link alternatifnya URL absolut.

```bash
pnpx create-unuy-ui-app@latest my-site --template nuxt-landing --i18n
```

Lewat giget, template datang dengan folder `_bilingual/`: hapus untuk satu bahasa, atau salin ke project (`cp -R _bilingual/. . && rm -rf _bilingual`) lalu tambahkan `@nuxtjs/i18n` untuk dua bahasa.

## CMS / portal berita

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

Dua bagian dalam satu aplikasi:
- **Situs publik** di `/` dan `/berita/:slug`, terbuka untuk semua orang. Hanya berita berstatus terbit yang tampil.
- **Admin** di `/admin/**`, harus login. Di sini berita ditulis dengan editor rich text, disimpan sebagai draf, lalu diterbitkan.

Strukturnya sama dengan [nuxt-starter](#struktur-folder): halaman dan layout di `app/`, `layers/base` identik, dan logika modul berita ada di `layers/posts`.

```
my-app/
├─ app/
│  ├─ app.config.ts                  # nama situs, halaman awal admin, menu admin
│  ├─ assets/css/main.css            # + gaya isi artikel (.article-body)
│  ├─ layouts/                       # public.vue (header + footer situs), dashboard.vue, auth.vue
│  └─ pages/
│     ├─ index.vue                   # /                  → daftar berita (filter ?kategori=, ?page=), public
│     ├─ login.vue                   # /login
│     ├─ berita/[slug].vue           # /berita/judul-x    → artikel + SEO (og:image dari sampul), public
│     └─ admin/
│        ├─ index.vue                # /admin             → redirect ke /admin/posts
│        └─ posts/
│           ├─ index.vue             # tabel: tab Semua/Terbit/Draf, filter kategori, cari, hapus
│           ├─ new.vue               # tulis berita baru
│           └─ [id].vue              # ubah berita
├─ layers/
│  ├─ base/                          # sama dengan nuxt-starter: api(), auth store + middleware, mock route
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

Halaman publik menunggu data sebelum render (`await suspense()`), jadi isi berita ada di HTML server untuk mesin pencari dan preview link. Halaman admin cukup memakai composable biasa.

Alur menulis berita:
1. Buka **Tulis Berita**, isi judul (slug dibuat otomatis), isi berita, lalu pilih kategori.
2. **Simpan Draf** menyimpan berita tanpa menampilkannya di situs publik.
3. **Terbitkan** meminta konfirmasi dulu. Setelah terbit, tanggal terbit terisi dan berita langsung muncul di `/`.
4. **Jadikan Draf** menurunkan berita dari situs publik.

::: warning Keamanan isi berita
Isi berita berupa HTML dari editor. Mock API membersihkannya saat disimpan (`cleanHtml` di `layers/posts/mocks/data.ts`), lalu halaman publik menampilkannya dengan `v-html`. Kalau pindah ke backend sendiri, pastikan backend juga **membersihkan HTML** dan **tidak pernah mengirim draf** lewat endpoint publik.
:::

Menambah tipe konten lain (misalnya Agenda): salin `layers/posts` ke `layers/agenda`, ganti nama dan query key-nya, lalu tambahkan menu di `app.config.ts`.

## Halaman siap copy

Halaman lengkap lain (landing page, kampus, editor) ada di [Templates](/id/templates/).

## Mengubah project lama

- Dari `unu-design-system` (Nuxt layer): [panduan migrasi](./migrate-from-layer).
- Dari React / hasil vibe coding: [panduan konversi](./convert-from-react).
