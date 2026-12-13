# @unuy/mcp

Model Context Protocol (MCP) server for **UNUY UI** (`@unuy/vue` + `@unuy/tokens`).

It gives AI coding agents (Kimi Code CLI, Claude Code, Cursor, VS Code Copilot, Codex, …) the **exact, source-extracted API** of every UNUY UI component — props, literal variant unions, defaults, `v-model` arguments, emits, slots, exported TypeScript types, composables, design tokens, and working page templates — plus a `validate_code` tool that checks generated `.vue` files against the real component contracts and the UNUY design rules.

The catalog is extracted at build time directly from `packages/vue/src` (via the TypeScript compiler + `@vue/compiler-sfc`), `packages/tokens/theme.css`, and the official docs, so agents never have to guess prop names or variant values.

## Quick start

Run this in your project root:

```bash
# Writes .kimi-code/mcp.json, .mcp.json (Claude Code), .cursor/mcp.json, and .vscode/mcp.json
npx -y @unuy/mcp@latest init

# Or pick one client: kimi | claude | cursor | vscode
npx -y @unuy/mcp@latest init --client kimi
```

Restart your AI client (or start a new session) afterwards. In Kimi Code CLI, run `/mcp` to check the connection.

### Manual configuration

Add the `unuy-ui` server to your client's `mcp.json`:

| Client | Project file | User-level file |
|---|---|---|
| Kimi Code CLI | `.kimi-code/mcp.json` | `~/.kimi-code/mcp.json` |
| Claude Code | `.mcp.json` | `~/.claude.json` |
| Cursor | `.cursor/mcp.json` | `~/.cursor/mcp.json` |
| VS Code (Copilot) | `.vscode/mcp.json` (uses `"servers"`) | — |

```json
{
  "mcpServers": {
    "unuy-ui": {
      "command": "npx",
      "args": ["-y", "@unuy/mcp"]
    }
  }
}
```

For Kimi Code CLI, tools load on demand by default. Add `"deferred": false` to the `unuy-ui` entry if you want all UNUY tools in the top-level tool list from the first message.

## Tools

| Tool | What it returns |
|---|---|
| `search_components` | Ranked UNUY components, blocks, and composables by name or use case (e.g. `"frozen columns pagination table"`, `"login"`, `"empty state"`). |
| `get_component_api` | Exact props (types, required/optional, defaults, literal values, JSDoc), `v-model` directives, emits, slots, CVA variants, exported types, and composables for an entry or sub-component (e.g. `select` → `SelectItem`). |
| `get_component_examples` | Working Vue 3 / Nuxt code examples from the official docs. |
| `get_design_tokens` | UNUY color tokens (light + dark values, Tailwind utilities), radius scale, and font families from `@unuy/tokens`. |
| `get_page_template` | Full `.vue` page templates (`crud`, `dashboard`, `table`, `detail`, `login`, `landing`, `campus`, `settings`, `profile`, `schedule`, `editor`, …). |
| `get_guide` | Official guides: `design-rules`, `recipes`, `theming`, `starters`, `installation`, `migration`, `convert-from-react`, `seo-audit`. |
| `get_starter_guide` | The `AGENTS.md` conventions for `nuxt-starter`, `vue-starter`, `nuxt-landing`, or `nuxt-cms`. |
| `validate_code` | Validates a `.vue` SFC or template snippet against exact component APIs and UNUY design rules. |

### What `validate_code` checks

- Unknown `<Ui*>` tags (with "did you mean" suggestions)
- Props that don't exist on the component, or invalid literal values (e.g. `variant="primary"` on `UiButton`)
- Missing required props (skipped when `v-bind="..."` spread is used)
- Unsupported `v-model` / `v-model:<arg>` and undeclared `@event` listeners
- Icon-only `UiButton` / `<button>` without `aria-label`, `<img>` without `alt`
- Hardcoded hex / `oklch()` / `rgb()` colors, raw Tailwind palette colors (`bg-blue-500`, `text-gray-600`), disallowed shadows (`shadow-xl`), gradients, and glassmorphism
- Native `<select>`, `<input type="date">`, `<input type="range">`
- Old `unu-design-system` or copied `components/ui/*` imports, React imports, and native `alert()` / `confirm()` (ignores UNUY's `useConfirm()`)

## Resources & prompts

- **Resources:** `unuy://catalog`, `unuy://component/{name}`, `unuy://tokens`, `unuy://design-rules`, `unuy://recipes`
- **Prompts:** `build-page`, `build-crud`, `migrate-to-unuy`

## CLI usage without an MCP client

You can also run the validator directly from a terminal or CI:

```bash
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue
npx -y @unuy/mcp@latest check src/pages/Home.vue --framework vue
```

Exits with code `1` if any `error`-severity issue is found (warnings do not fail the command). Pass `--json` for machine-readable output.

## Recommended agent workflow (cara pakai)

Pair `@unuy/mcp` with the `unuy-ui` skill (`npx skills add iiibnuadam/unuy-ui`):

1. **Find the right piece:** `search_components({ query: "frozen columns pagination table" })` → `data-table` + `blocks/table`.
2. **Read the exact contract:** `get_component_api({ name: "data-table" })` → `columns`, `data`, `manual`, `:total`, `v-model:page`, `v-model:page-size`, `:pin`, `:loading`, `:error`, `@retry`, `@row-click`.
3. **Start from working code:** `get_page_template({ name: "crud" })` or `get_component_examples({ name: "data-table" })`.
4. **Write the `.vue` file**, then call `validate_code({ code, filename })` and fix all `error` issues (and clean up warnings).
5. **Build & check visually:** `pnpm build` (Nuxt: `npx nuxi typecheck`), then check light/dark mode, narrow widths, and loading/error/empty states.

Or invoke a built-in MCP prompt directly from your client: `build-page`, `build-crud`, or `migrate-to-unuy`.

### Keeping `@unuy/vue` and `@unuy/mcp` versions aligned

Install matching versions in your app (`pnpm add @unuy/vue@latest && npx -y @unuy/mcp@latest init`). The catalog is regenerated from `@unuy/vue` source on every release. If the installed `@unuy/vue` version differs from the MCP catalog version, tool responses include a `versionNote` so the agent knows.

## Development & sync flow (in this monorepo)

Every catalog entry is derived from a single source of truth — there is no hand-maintained API list to forget:

| You change | Extracted from | Exposed through |
|---|---|---|
| Component (`packages/vue/src/components/ui/<name>/`) | `<script setup>` props/models/emits/slots + `index.ts` CVA & types | `search_components`, `get_component_api`, `validate_code` |
| Block (`packages/vue/src/components/blocks/<group>/`) | Exported `.vue` files + `types.ts` / composables | `get_component_api`, `get_starter_guide`, `validate_code` |
| Design tokens (`packages/tokens/theme.css`) | `:root`, `.dark`, `@theme inline` | `get_design_tokens`, `validate_code` |
| Component/block docs (`apps/docs/components/*.md`, `apps/docs/blocks/*.md`) | Description, ```vue fences, usage notes | `get_component_examples`, `search_components` |
| Page template (`apps/docs/examples/*Page.vue`) | Full `.vue` SFC + `<Ui*>` usage | `get_page_template` |
| Starter (`templates/<name>/AGENTS.md`, `package.json`) | Starter conventions & description | `get_starter_guide` |
| Skill & guides (`skills/unuy-ui/references/*`, `apps/docs/guide/*`) | Design rules, recipes, migration, SEO | `get_guide`, `search_components` (`useFor`) |

### Watch mode while editing

```bash
pnpm dev:mcp   # or: pnpm --filter @unuy/mcp dev
```

Runs `tsc` once, extracts `dist/generated/catalog.json` + `src/generated/catalog.json`, then watches `packages/vue/src`, `packages/tokens/theme.css`, `apps/docs/{components,blocks,guide,foundations,examples,scripts}`, `skills/unuy-ui`, and `templates/` (ignoring `node_modules`, `.nuxt`, `dist`, `.output`). Saving a file rebuilds the catalog in ~2s and prints a count diff (e.g. `props: 2189 → 2191`).

To have an MCP client read **live from source on startup** instead of the bundled JSON:

```json
{
  "mcpServers": {
    "unuy-ui": {
      "command": "node",
      "args": ["/path/to/unuy-ui/packages/mcp/dist/cli.js", "serve", "--live"],
      "env": { "UNUY_MCP_LIVE": "1" }
    }
  }
}
```

You can also point any client at a specific file with `--catalog /path/to/catalog.json` (or `UNUY_MCP_CATALOG`).

### Checks & release

```bash
pnpm --filter @unuy/mcp build       # tsc + extract catalog into dist/generated/catalog.json
pnpm --filter @unuy/mcp test        # build + vitest (includes a catalog-vs-source freshness test)
pnpm --filter @unuy/mcp typecheck
pnpm --filter docs build            # regenerates skills/unuy-ui/references/api (commit it)
```

- `test/extractor.test.ts` fails if `loadCatalog()` differs from a fresh `extractCatalog()` of the repo, or if any manifest entry / page template / starter is missing.
- `.github/workflows/release.yml` runs `@unuy/mcp` tests and publishes `mcp` after `tokens`, `vue`, and `create-unuy-ui-app` on every `v*` tag (and `@unuy/mcp`'s `prepack` rebuilds the catalog during `pnpm pack`).

Programmatic use:

```ts
import { createUnuyMcpServer, loadCatalog, validateCode } from '@unuy/mcp'

const catalog = loadCatalog()
const server = createUnuyMcpServer(catalog)
const result = validateCode(catalog, '<template><UiButton variant="gold">Daftar</UiButton></template>')
```

Docs: https://iiibnuadam.github.io/unuy-ui/guide/ai-agents
