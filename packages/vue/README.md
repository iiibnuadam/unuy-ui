# @unuy/vue

UNUY UI components for Vue 3 and Nuxt — shadcn-vue + reka-ui tuned to the Universitas Nahdlatul Ulama Yogyakarta design system, plus page blocks (app shell, auth, landing) and a Nuxt module.

```bash
pnpm add @unuy/vue @lucide/vue
```

```css
@import "tailwindcss";
@import "@unuy/vue/style.css";
```

- **Nuxt:** `modules: ['@unuy/vue/nuxt']` → `<UiButton>`, `<UiDataTable>`, `<UiAppShell>` auto-imported.
- **Vue:** `import { Button } from '@unuy/vue/button'`, `import { AppShell } from '@unuy/vue/blocks/app-shell'`.

Docs and templates: https://iiibnuadam.github.io/unuy-ui · AI agent skill: `npx skills add iiibnuadam/unuy-ui`
