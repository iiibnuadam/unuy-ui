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

## Development (in this monorepo)

```bash
pnpm --filter @unuy/mcp build   # tsc + extract catalog into dist/generated/catalog.json
pnpm --filter @unuy/mcp test    # build + vitest (extractor, validator, MCP server, CLI)
pnpm --filter @unuy/mcp typecheck
```

Programmatic use:

```ts
import { createUnuyMcpServer, loadCatalog, validateCode } from '@unuy/mcp'

const catalog = loadCatalog()
const server = createUnuyMcpServer(catalog)
const result = validateCode(catalog, '<template><UiButton variant="gold">Daftar</UiButton></template>')
```

Docs: https://iiibnuadam.github.io/unuy-ui/guide/ai-agents
