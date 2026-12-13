# Templates

Halaman lengkap siap copy. Semua memakai tag `Ui*` (Nuxt auto-import). Untuk Vue biasa, ganti `<UiButton>` → `import { Button } from '@unuy/vue/button'`.

Di Nuxt, taruh di `app/pages/…` dan tambahkan `definePageMeta({ layout: 'dashboard', breadcrumbs: [...] })` — layout `dashboard` dari [starter](/id/guide/starters) sudah berisi `AppShell`.

## Halaman data (CRUD)

Filter prodi, pencarian, tabel dengan sorting & pagination, empty/not-found state, menu aksi per baris, dialog tambah/ubah dengan `DynamicForm` + zod, konfirmasi hapus, toast.

<Demo src="/preview/crud" :height="720" />

::: details Kode — CrudPage.vue
<<< ../../examples/CrudPage.vue
:::

## Halaman detail

<Demo src="/preview/detail" :height="760" />

::: details Kode — DetailPage.vue
<<< ../../examples/DetailPage.vue
:::

## Dashboard

<Demo src="/preview/dashboard" :height="760" />

::: details Kode — DashboardPage.vue
<<< ../../examples/DashboardPage.vue
:::

## Login

<Demo src="/preview/login" :height="640" />

::: details Kode — LoginPage.vue
<<< ../../examples/LoginPage.vue
:::

## Landing page

<Demo src="/preview/landing" :height="800" />

::: details Kode — LandingPage.vue
<<< ../../examples/LandingPage.vue
:::

## Layout dashboard (dipakai semua halaman di atas)

::: details Kode — layouts/dashboard.vue (versi demo)
<<< ../../examples/_Shell.vue
:::
