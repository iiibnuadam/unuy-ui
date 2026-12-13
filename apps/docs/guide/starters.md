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

```
my-app/
├─ app/                              # kode frontend (Nuxt 4 srcDir)
│  ├─ app.vue                        # root: <NuxtLayout> + Toaster + ConfirmDialogProvider
│  ├─ app.config.ts                  # nama aplikasi + menu sidebar
│  ├─ error.vue                      # halaman 404 / 500 (<UiErrorPage>)
│  ├─ assets/css/main.css            # Tailwind v4 + @unuy/vue/style.css
│  │
│  ├─ layouts/
│  │  ├─ dashboard.vue               # <UiAppShell>: sidebar, navbar, breadcrumb, menu user + logout
│  │  └─ auth.vue                    # <UiAuthLayout>: panel hijau + form
│  │
│  ├─ middleware/
│  │  └─ auth.global.ts              # belum login → /login?redirect=…  (lewati: definePageMeta({ public: true }))
│  │
│  ├─ composables/                   # auto-import
│  │  ├─ useAuth.ts                  # token + user di cookie, login(), logout(), loggedIn
│  │  ├─ useApi.ts                   # $fetch + base URL + Bearer token + toast error + 401 → logout
│  │  └─ useStudentApi.ts            # list / get / create / update / remove → satu fungsi per endpoint
│  │
│  ├─ components/
│  │  └─ students/
│  │     └─ FormDialog.vue           # dialog tambah/ubah → dipakai sebagai <StudentsFormDialog>
│  │
│  ├─ utils/
│  │  └─ format.ts                   # formatDate(), formatNumber() (id-ID), auto-import
│  │
│  └─ pages/                         # URL = path file
│     ├─ index.vue                   # /                → redirect ke /dashboard
│     ├─ login.vue                   # /login           → layout auth, public
│     └─ dashboard/
│        ├─ index.vue                # /dashboard       → StatCard + tabel terbaru
│        ├─ settings.vue             # /dashboard/settings
│        └─ students/
│           ├─ index.vue             # /dashboard/students     → list + filter + CRUD
│           └─ [id].vue              # /dashboard/students/12  → detail
│
├─ shared/                           # auto-import di app/ DAN server/
│  ├─ types/
│  │  ├─ api.ts                      # Paginated<T>, Breadcrumb, AuthUser
│  │  └─ student.ts                  # Student, StudentInput, StudentQuery
│  └─ utils/
│     └─ student.ts                  # PRODI, STATUS (label + warna badge), studentSchema (zod)
│
├─ server/                           # MOCK API — hapus kalau sudah ada backend
│  ├─ utils/db.ts                    # data di memori (36 mahasiswa), reset saat restart
│  └─ api/
│     ├─ auth/login.post.ts          # POST /api/auth/login
│     ├─ stats.get.ts                # GET  /api/stats
│     └─ students/
│        ├─ index.get.ts             # GET    /api/students?page&pageSize&q&prodi
│        ├─ index.post.ts            # POST   /api/students
│        ├─ [id].get.ts              # GET    /api/students/:id
│        ├─ [id].put.ts              # PUT    /api/students/:id
│        └─ [id].delete.ts           # DELETE /api/students/:id
│
├─ nuxt.config.ts                    # modul @unuy/vue/nuxt, titleTemplate, runtimeConfig.public.apiBase
├─ index.d.ts                        # tipe definePageMeta: breadcrumbs, public
├─ .env.example                      # NUXT_PUBLIC_API_BASE
├─ AGENTS.md                         # aturan untuk AI agent (CLAUDE.md menunjuk ke sini)
└─ package.json
```

### Alur login

1. `middleware/auth.global.ts` jalan sebelum setiap halaman. Kalau belum ada token, user diarahkan ke `/login?redirect=/halaman-tujuan`.
2. `pages/login.vue` memanggil `useAuth().login()`, yang mengirim `POST /api/auth/login`. Token dan user disimpan di cookie, jadi sesi tetap ada setelah reload dan tetap terbaca saat SSR.
3. Setelah login, user dikembalikan ke `redirect`, atau ke `/dashboard` kalau tidak ada.
4. Menu user di navbar memanggil `logout()`. Response `401` dari API juga otomatis logout (lihat `useApi`).

```ts
// pages/login.vue
await login({ email, password })
await navigateTo((route.query.redirect as string) || '/dashboard')

// halaman yang tidak perlu login
definePageMeta({ layout: 'auth', public: true })
```

### Lapisan API

Semua request lewat `useApi()`, jadi base URL, token, dan error ditangani di satu tempat. Halaman tidak menulis URL sendiri; mereka memanggil fungsi per endpoint:

```ts
// composables/useStudentApi.ts
export function useStudentApi() {
  const api = useApi()
  return {
    list: (query: StudentQuery) => api<Paginated<Student>>('/students', { query }),
    get: (id: number) => api<Student>(`/students/${id}`),
    create: (body: StudentInput) => api<Student>('/students', { method: 'POST', body }),
    update: (id: number, body: StudentInput) => api<Student>(`/students/${id}`, { method: 'PUT', body }),
    remove: (id: number) => api(`/students/${id}`, { method: 'DELETE' }),
  }
}
```

Di halaman, `useAsyncData` + `watch` akan fetch ulang setiap kali filter berubah:

```ts
// pages/dashboard/students/index.vue
const page = ref(1)
const q = ref('')
const { data, pending, error, refresh } = await useAsyncData(
  'students',
  () => api.list({ page: page.value, pageSize: 10, q: q.value }),
  { watch: [page, q] },
)
```

```vue
<UiDataTable
  v-model:page="page" manual
  :columns="columns" :data="data?.data ?? []" :total="data?.total ?? 0"
  :loading="pending" :error="error?.message" :search-active="!!q"
  @retry="refresh"
/>
```

### Pindah ke backend asli

1. Isi `.env`:
   ```bash
   NUXT_PUBLIC_API_BASE=https://api.unu-jogja.ac.id/v1
   ```
2. Pastikan endpoint backend mengikuti bentuk yang sama: list mengembalikan `{ data, total }`, dan error mengembalikan `{ message }`. Kalau berbeda, cukup ubah `useStudentApi.ts`; halaman tidak perlu disentuh.
3. Hapus folder `server/` (mock).

### Contoh: menambah modul baru (Dosen)

**1. Tipe + skema** di `shared/` (auto-import di frontend dan mock server):

```ts
// shared/types/lecturer.ts
export interface Lecturer { id: number, nidn: string, name: string, prodi: string }
export type LecturerInput = Omit<Lecturer, 'id'>
```

```ts
// shared/utils/lecturer.ts
import { z } from 'zod'
export const lecturerSchema = z.object({
  nidn: z.string().regex(/^\d{10}$/, 'NIDN harus 10 digit'),
  name: z.string().min(3),
  prodi: z.enum(PRODI),
})
```

**2. Fungsi API**:

```ts
// app/composables/useLecturerApi.ts
export function useLecturerApi() {
  const api = useApi()
  return {
    list: (query: { page?: number, q?: string }) => api<Paginated<Lecturer>>('/lecturers', { query }),
    create: (body: LecturerInput) => api<Lecturer>('/lecturers', { method: 'POST', body }),
  }
}
```

**3. Halaman**: salin `pages/dashboard/students/index.vue` ke `pages/dashboard/lecturers/index.vue`, lalu ganti kolom dan API-nya:

```vue
<script setup lang="ts">
import type { ColumnDef } from '@unuy/vue/data-table'
import { Plus, UserRound } from '@lucide/vue'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Dosen' }] })

const api = useLecturerApi()
const page = ref(1)
const q = ref('')
const { data, pending, error, refresh } = await useAsyncData('lecturers', () => api.list({ page: page.value, q: q.value }), { watch: [page, q] })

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
               :loading="pending" :error="error?.message" :search-active="!!q" @retry="refresh" />
</template>
```

**4. Menu**: tambahkan item di `app/app.config.ts`. Item aktif mengikuti URL, termasuk halaman turunan seperti `/dashboard/lecturers/5`.

```ts
{ label: 'Akademik', items: [
  { title: 'Mahasiswa', to: '/dashboard/students', icon: GraduationCap },
  { title: 'Dosen', to: '/dashboard/lecturers', icon: UserRound },
] },
```

**5. (Opsional) Mock**: tambahkan `server/api/lecturers/index.get.ts`. Langkah ini bisa dilewati kalau backend sudah ada.

::: tip Konvensi Nuxt yang sering bikin bingung
- Komponen di `components/students/FormDialog.vue` dipakai sebagai `<StudentsFormDialog>` (nama folder + nama file).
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
- Daftar block lengkap: [Landing](/blocks/landing) dan [Campus](/blocks/campus).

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

```
my-app/
├─ app/
│  ├─ app.config.ts                  # nama situs + menu admin
│  ├─ layouts/
│  │  ├─ public.vue                  # header + footer situs publik
│  │  ├─ dashboard.vue               # admin: <UiAppShell>
│  │  └─ auth.vue
│  ├─ middleware/auth.global.ts      # hanya /admin yang butuh login
│  ├─ composables/
│  │  ├─ useAuth.ts, useApi.ts       # sama dengan nuxt-starter
│  │  └─ usePostApi.ts               # admin: list/get/create/update/remove · publik: published/bySlug
│  ├─ components/posts/Editor.vue    # <PostsEditor>: EditorLayout + RichTextEditor + kategori/ringkasan/tag/sampul
│  ├─ assets/css/main.css            # + gaya isi artikel (.article-body)
│  └─ pages/
│     ├─ index.vue                   # /                  → daftar berita (filter ?kategori=, ?page=)
│     ├─ berita/[slug].vue           # /berita/judul-x    → artikel + SEO (og:image dari sampul)
│     ├─ login.vue
│     └─ admin/
│        ├─ index.vue                # /admin             → redirect ke /admin/posts
│        └─ posts/
│           ├─ index.vue             # tabel: tab Semua/Terbit/Draf, filter kategori, cari, hapus
│           ├─ new.vue               # tulis berita baru
│           └─ [id].vue              # ubah berita
├─ shared/
│  ├─ types/post.ts                  # Post, PostInput, PostQuery
│  └─ utils/post.ts                  # CATEGORIES, POST_STATUS, slugify(), postSchema (zod)
└─ server/                           # MOCK API
   ├─ utils/db.ts                    # data berita + uniqueSlug() + cleanHtml() (sanitize-html)
   └─ api/
      ├─ posts/…                     # admin: GET/POST /api/posts, GET/PUT/DELETE /api/posts/:id
      └─ public/posts/…              # publik: GET /api/public/posts, GET /api/public/posts/:slug (draf → 404)
```

Alur menulis berita:
1. Buka **Tulis Berita**, isi judul (slug dibuat otomatis), isi berita, lalu pilih kategori.
2. **Simpan Draf** menyimpan berita tanpa menampilkannya di situs publik.
3. **Terbitkan** meminta konfirmasi dulu. Setelah terbit, tanggal terbit terisi dan berita langsung muncul di `/`.
4. **Jadikan Draf** menurunkan berita dari situs publik.

::: warning Keamanan isi berita
Isi berita berupa HTML dari editor. Mock API membersihkannya saat disimpan (`cleanHtml`), lalu halaman publik menampilkannya dengan `v-html`. Kalau pindah ke backend sendiri, pastikan backend juga **membersihkan HTML** dan **tidak pernah mengirim draf** lewat endpoint publik.
:::

Menambah tipe konten lain (misalnya Agenda): salin tipe dan skema `post`, `usePostApi`, `pages/admin/posts/*`, editor, dan halaman publik, lalu tambahkan menu di `app.config.ts`.

## Halaman siap copy

Halaman lengkap lain (landing page, kampus, editor) ada di [Templates](/templates/).

## Mengubah project lama

- Dari `unu-design-system` (Nuxt layer): [panduan migrasi](./migrate-from-layer).
- Dari React / hasil vibe coding: [panduan konversi](./convert-from-react).
