# Instalasi

Butuh Tailwind CSS v4 dan Vue 3.5+. Node ≥ 22.

## Nuxt 4

::: code-group

```bash [pnpm]
pnpm add @unuy/vue @lucide/vue
pnpm add -D tailwindcss @tailwindcss/vite
```

```bash [npm]
npm i @unuy/vue @lucide/vue
npm i -D tailwindcss @tailwindcss/vite
```

```bash [yarn]
yarn add @unuy/vue @lucide/vue
yarn add -D tailwindcss @tailwindcss/vite
```

```bash [bun]
bun add @unuy/vue @lucide/vue
bun add -d tailwindcss @tailwindcss/vite
```

:::

```ts
// nuxt.config.ts
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@unuy/vue/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
})
```

```css
/* app/assets/css/main.css */
@import "tailwindcss";
@import "@unuy/vue/style.css";
```

Semua komponen sekarang tersedia dengan prefix `Ui`, tanpa import:

```vue
<template>
  <UiButton>Simpan</UiButton>
  <UiDataTable :columns="columns" :data="rows" />
</template>
```

Composable juga auto-import: `useConfirm()`, `useSidebar()`, `toast`.

### Opsi module

```ts
export default defineNuxtConfig({
  unu: {
    prefix: 'Ui',                               // <UiButton>
    components: ['button', 'dialog', 'data-table'], // hanya daftarkan sebagian (default: semua)
  },
})
```

::: tip Install semua vs per komponen
Default-nya semua komponen terdaftar, tapi Nuxt hanya mem-bundle yang benar-benar dipakai di template. Opsi `components` berguna untuk membatasi apa yang boleh dipakai tim/agent, bukan untuk ukuran bundle.
:::

## Vue 3 + Vite

::: code-group

```bash [pnpm]
pnpm add @unuy/vue @lucide/vue
pnpm add -D tailwindcss @tailwindcss/vite
```

```bash [npm]
npm i @unuy/vue @lucide/vue
npm i -D tailwindcss @tailwindcss/vite
```

```bash [yarn]
yarn add @unuy/vue @lucide/vue
yarn add -D tailwindcss @tailwindcss/vite
```

```bash [bun]
bun add @unuy/vue @lucide/vue
bun add -d tailwindcss @tailwindcss/vite
```

:::

```ts
// vite.config.ts
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
export default { plugins: [vue(), tailwindcss()] }
```

```css
/* src/assets/main.css */
@import "tailwindcss";
@import "@unuy/vue/style.css";
```

### Per komponen (disarankan)

```vue
<script setup lang="ts">
import { Button } from '@unuy/vue/button'
import { DataTable } from '@unuy/vue/data-table'
import { AppShell } from '@unuy/vue/blocks/app-shell'
</script>
```

### Semua sekaligus

```ts
import { Button, Dialog, DataTable } from '@unuy/vue'
```

Keduanya tree-shaken; subpath per komponen hanya membuat import lebih jelas dan type-check lebih cepat.

## Dependensi opsional

Beberapa komponen butuh library tambahan. Install hanya kalau komponennya dipakai:

| Komponen | Install |
|---|---|
| `DynamicForm`, `Form` | `vee-validate @vee-validate/zod zod@3` |
| `RichTextEditor` | `@tiptap/vue-3 @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/pm` |
| `Chart*` | `@unovis/vue @unovis/ts` |
| `CodeBlock` | `shiki` |

## Font

Token memakai `Inter`. Di Nuxt: `@nuxt/fonts` (otomatis), atau tambahkan `<link>` Google Fonts. Tanpa Inter, fallback ke font sistem.
