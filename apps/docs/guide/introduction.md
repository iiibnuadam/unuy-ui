# Introduction

**UNUY UI** is the UI framework for the apps of Universitas Nahdlatul Ulama Yogyakarta. It is built on [shadcn-vue](https://www.shadcn-vue.com) + [reka-ui](https://reka-ui.com) (headless and accessible), styled to the UNU design system, plus the composite components, blocks and page templates that keep coming back in campus apps (SIAKAD, OBA and others).

## What's inside

| Package | Contents |
|---|---|
| `@unuy/vue` | Every component (`Button`, `DataTable`, `DynamicForm`, …), blocks (`AppShell`, `LoginForm`, `HeroSection`, …) and the Nuxt module (`@unuy/vue/nuxt`) |
| `@unuy/tokens` | The Tailwind CSS v4 theme: colors, radius, dark mode. Framework-agnostic, so a future React version can use it too |
| `@unuy/mcp` | MCP server + `unuy-mcp` CLI: source-extracted component APIs, tokens, page templates, and `validate_code` for AI agents ([For AI agents](./ai-agents)) |
| `create-unuy-ui-app` | Scaffolds a new project from the starters (`npx create-unuy-ui-app@latest`) |

| Starter | For |
|---|---|
| `templates/nuxt-starter` | A new Nuxt 4 project: dashboard and auth layouts, login, error page, AGENTS.md |
| `templates/vue-starter` | A new Vue 3 + Vite + vue-router project |

## Principles

1. **Tokens first.** Colors, radius and shadows come from tokens. Never write hex/oklch colors in a component.
2. **Reach for composite components before writing your own.** A CRUD page = `PageHeader` + `SearchInput` + `DataTable` + `RowActions` + `Dialog`/`DynamicForm` + `useConfirm`.
3. **The shadcn-vue API is unchanged.** Base components have the same props as shadcn-vue, so its docs and examples still apply.
4. **The UI speaks Indonesian by default.** Built-in text (placeholders, "Batal", "Simpan", empty states) is Indonesian and can be changed through props. Examples in these docs use Indonesian UI copy for the same reason.

## Next

- [Installation](./installation)
- [Starters / Boilerplate](./starters)
- [Design rules](/foundations/design-rules)
- [For AI agents](./ai-agents)
