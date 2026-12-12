# Starter / Boilerplate

Dua starter kosong siap pakai. Keduanya sudah berisi: tema UNU, layout dashboard (sidebar + navbar + breadcrumb + ⌘K), layout auth, halaman login, halaman error, toast, dialog konfirmasi, dan `AGENTS.md`.

## Nuxt 4

```bash
npx giget@latest gh:iiibnuadam/unuy-ui/templates/nuxt-starter my-app
cd my-app && pnpm install && pnpm dev
```

```
app/
├─ app.vue              # Toaster + ConfirmDialogProvider
├─ app.config.ts        # nama aplikasi + menu sidebar
├─ assets/css/main.css  # Tailwind + @unuy/vue/style.css
├─ layouts/
│  ├─ dashboard.vue     # <UiAppShell>
│  └─ auth.vue          # <UiAuthLayout>
├─ pages/
│  ├─ login.vue
│  └─ dashboard/index.vue
└─ error.vue            # <UiErrorPage>
AGENTS.md               # aturan untuk AI agent
```

Menambah halaman: buat `app/pages/dashboard/xxx.vue` dengan `definePageMeta({ layout: 'dashboard', breadcrumbs: [...] })`, lalu tambahkan menunya di `app/app.config.ts`.

## Vue 3 + Vite

```bash
npx giget@latest gh:iiibnuadam/unuy-ui/templates/vue-starter my-app
cd my-app && pnpm install && pnpm dev
```

```
src/
├─ main.ts            # router
├─ App.vue            # pilih layout dari route.meta.layout
├─ nav.ts             # nama aplikasi + menu sidebar
├─ layouts/           # DashboardLayout, AuthLayout
└─ pages/             # LoginPage, DashboardPage, NotFoundPage
```

## Halaman siap copy

Halaman lengkap (CRUD list, detail, dashboard, landing page) ada di [Templates](/templates/). Copy file-nya ke `pages/`.

## Mengubah project lama

- Dari `unu-design-system` (Nuxt layer): [panduan migrasi](./migrate-from-layer).
- Dari React / hasil vibe coding: [panduan konversi](./convert-from-react).
