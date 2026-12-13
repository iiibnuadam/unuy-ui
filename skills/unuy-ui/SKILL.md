---
name: unuy-ui
description: Build Vue 3 / Nuxt apps with UNUY UI (@unuy/vue), the UNU Yogyakarta design system. Use when starting a new UNU app (admin dashboard, landing page, CMS / news portal), adding pages or modules to a project that depends on @unuy/vue, converting a page to the UNU look, migrating from the old unu-design-system layer, converting a React / vibe-coded app to the UNUY stack, or auditing / fixing SEO of a public page (landing, campus/PMB site, news). Covers which starter to scaffold, which component to reach for, the design rules, and step-by-step recipes.
---

# UNUY UI

UNUY UI = shadcn-vue + reka-ui tuned to the UNU design system, published as `@unuy/vue` (components) and `@unuy/tokens` (theme). Docs: https://iiibnuadam.github.io/unuy-ui · Storybook (live props): https://iiibnuadam.github.io/unuy-ui/storybook/

## 1. New project: pick a starter

Ask what they are building if it isn't clear, then scaffold. Never build the shell (sidebar, login, layout) from scratch.

| They want | `--template` |
|---|---|
| Admin app / internal system (SIAKAD-style, data tables, forms) | `nuxt-starter` |
| Same, without Nuxt (plain Vite SPA) | `vue-starter` |
| Landing page: product/app page or campus / PMB site | `nuxt-landing` |
| CMS / news portal: admin writes posts, public site shows them | `nuxt-cms` |

```bash
npx create-unuy-ui-app@latest <dir> --template <name> --install   # non-interactive, use this from an agent
cd <dir> && pnpm dev
```

Without the CLI: `npx giget@latest gh:iiibnuadam/unuy-ui/templates/<name> <dir>`. Demo login for the admin starters: any email, password `unu`.

Each starter is a working example app with its own `AGENTS.md`. **Read that file first**: it holds the folder layout and conventions for that starter. Then rename the example (Mahasiswa / Berita) to the real domain instead of adding a second pattern next to it.

## 2. Existing project

- Check `package.json` for `@unuy/vue`. If missing: `pnpm add @unuy/vue @unuy/tokens`, then follow https://iiibnuadam.github.io/unuy-ui/guide/installation (Nuxt: `modules: ['@unuy/vue/nuxt']`; CSS: `@import "tailwindcss"; @import "@unuy/vue/style.css";`).
- Nuxt: components are auto-imported as `<UiButton>`, `<UiDataTable>`…; `useConfirm()` and `toast` too. Vue: `import { Button } from '@unuy/vue/button'`, blocks from `@unuy/vue/blocks/<name>`.
- In render functions (`h()` in table cells) always import from the package, even in Nuxt: `import { Badge } from '@unuy/vue/badge'`.
- **Migrating or converting** (old `unu-design-system` Nuxt layer, a project with copied shadcn-vue components like siakad-fe, or a React / Vue / HTML vibe-coded app from v0, Lovable, Bolt, Cursor): follow [references/api/migration.md](references/api/migration.md). It has the old → new API table, the React → Vue syntax and component maps, and the checklist that strips random colors, gradients and shadows. Work page by page and build after each page.

## 3. Before writing any UI

1. Look up the component in [references/components.md](references/components.md) (which one to use). For its full props, slots and examples open the matching file in [references/api/](references/api/README.md). If one exists, use it. Never copy component source into the app or rebuild one (no hand-made tables, modals, toasts, date pickers, sidebars).
2. Follow [references/design-rules.md](references/design-rules.md): tokens only (`bg-primary`, `text-muted-foreground`), no hex colors, Indonesian copy, loading / error / empty states on every async view.
3. For a whole page, start from a recipe in [references/recipes.md](references/recipes.md) or a template in [references/api/templates.md](references/api/templates.md). Colors, radius, dark mode: [references/api/theming.md](references/api/theming.md).

## 4. SEO (public pages)

When a landing, campus/PMB or news page is about to ship, a URL is not indexing, or the user asks for SEO, schema or a sitemap: follow [references/seo/audit.md](references/seo/audit.md). It scores the page, reports Critical → Low findings and fixes them in the starter files (`useSeoMeta`, `robots.txt`, sitemap, JSON-LD). Admin pages get `noindex`, not an audit.

## 5. Finish

- If the `unuy-ui` MCP server (`@unuy/mcp`) is connected, call `get_component_api` before using a component and `validate_code` on every `.vue` file you write; fix all errors. Without MCP, you can still validate from the CLI: `npx -y @unuy/mcp@latest check <file.vue>`. Setup: https://iiibnuadam.github.io/unuy-ui/guide/ai-agents
- Run the project's typecheck/build (`pnpm build`; Nuxt also `npx nuxi typecheck`).
- Open the page in a browser and check it: light and dark, a narrow width, the empty and error states.
- Destructive actions confirm first (`useConfirm`, `variant: 'destructive'`). Every input has a label.
