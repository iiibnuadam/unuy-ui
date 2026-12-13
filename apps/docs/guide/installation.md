# Installation

Needs Tailwind CSS v4 and Vue 3.5+. Node ≥ 22.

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

Every component is now available with the `Ui` prefix, no imports:

```vue
<template>
  <UiButton>Simpan</UiButton>
  <UiDataTable :columns="columns" :data="rows" />
</template>
```

Composables are auto-imported too: `useConfirm()`, `useLoader()`, `useSidebar()`, `toast`.

### Module options

```ts
export default defineNuxtConfig({
  unu: {
    prefix: 'Ui',                               // <UiButton>
    components: ['button', 'dialog', 'data-table'], // register only some (default: all)
  },
})
```

::: tip Install everything vs per component
By default every component is registered, but Nuxt only bundles the ones a template actually uses. The `components` option is for limiting what a team/agent may use, not for bundle size.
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

### Per component (recommended)

```vue
<script setup lang="ts">
import { Button } from '@unuy/vue/button'
import { DataTable } from '@unuy/vue/data-table'
import { AppShell } from '@unuy/vue/blocks/app-shell'
</script>
```

### Everything at once

```ts
import { Button, Dialog, DataTable } from '@unuy/vue'
```

Both are tree-shaken; per-component subpaths just make imports clearer and typechecking faster.

## Optional dependencies

Some components need extra libraries. Install them only when you use the component:

| Component | Install |
|---|---|
| `DynamicForm`, `Form` | `vee-validate @vee-validate/zod zod@3` |
| `RichTextEditor` | `@tiptap/vue-3 @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/pm` |
| `Chart*` | `@unovis/vue @unovis/ts` |
| `CodeBlock` | `shiki` |

## Font

The tokens use `Inter`. In Nuxt: `@nuxt/fonts` (automatic), or add a Google Fonts `<link>`. Without Inter, the system font is the fallback.
