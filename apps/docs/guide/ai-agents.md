# For AI agents

UNUY UI is designed so AI agents produce consistent UI without line-by-line supervision. There are two complementary pieces:

1. The **`unuy-ui` skill**: one `SKILL.md` folder (the open [Agent Skills](https://agentskills.io) format), so it installs into Claude Code, Codex, Antigravity, Kimi Code, Cursor, Gemini CLI, GitHub Copilot, OpenCode and any other agent that supports skills. It teaches the workflow: which starter to pick, which component to reach for, and the design rules.
2. The **`@unuy/mcp` server** ([Model Context Protocol](https://modelcontextprotocol.io)): gives the agent the **exact, source-extracted API** of every component (props, literal variant values, defaults, `v-model` arguments, emits, slots, exported types, composables) and a `validate_code` tool that checks generated `.vue` files against those contracts and the UNUY design rules. Use both together for the most precise output.

## 1. Install the `unuy-ui` skill

The agent loads the skill on its own when the task fits (building a UNU app, adding a page, changing the look). Contents:

| File | Contents |
|---|---|
| `SKILL.md` | Which starter to use (dashboard, landing, CMS), steps for new and existing projects, a checklist before finishing |
| `references/components.md` | A "need → component" table: reach for these before writing your own |
| `references/design-rules.md` | The UNU design rules |
| `references/recipes.md` | Recipes for a CRUD module, landing page, CMS content type |
| `references/seo/` | SEO audit & fixes for public pages (landing, PMB, news): a score, Critical → Low findings, fixes in the starter files. Adapted from [kedata-seo](https://github.com/Kedata-Indonesia/vibeskills) / [claude-seo](https://github.com/AgriciDaniel/claude-seo) (MIT) |
| `references/api/` | The **full API** of every component and block (props, slots, examples), theme tokens, page templates. Generated from these docs on every build, so it always matches the latest version |

### Quick way (every agent)

With the [`skills`](https://github.com/vercel-labs/skills) CLI: it detects the installed agents and puts the skill in the right folder for each.

::: code-group

```bash [pnpm]
# Detects the installed agents, then asks where to install
pnpx skills add iiibnuadam/unuy-ui

# Straight to specific agents, globally (every project)
pnpx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

```bash [npm]
# Detects the installed agents, then asks where to install
npx skills add iiibnuadam/unuy-ui

# Straight to specific agents, globally (every project)
npx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

```bash [yarn]
# Detects the installed agents, then asks where to install
yarn dlx skills add iiibnuadam/unuy-ui

# Straight to specific agents, globally (every project)
yarn dlx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

```bash [bun]
# Detects the installed agents, then asks where to install
bunx skills add iiibnuadam/unuy-ui

# Straight to specific agents, globally (every project)
bunx skills add iiibnuadam/unuy-ui -g -a claude-code -a codex -a antigravity -a kimi-code-cli
```

:::

Agent names for `-a`: `claude-code`, `codex`, `antigravity`, `kimi-code-cli`, `cursor`, `gemini-cli`, `github-copilot`, `opencode`, `qwen-code`, `windsurf`, `trae`, `cline`, `roo`. Without `-g`, the skill goes into the current project (it gets committed, so the whole team has it). Run the same command again to update the skill.

### By hand, per agent

If you'd rather not use the `skills` CLI, copy the folder directly:

::: code-group

```bash [Claude Code]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .claude/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.claude/skills/unuy-ui     # global
```

```bash [Codex]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.agents/skills/unuy-ui     # global
```

```bash [Antigravity]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.gemini/config/skills/unuy-ui     # global
```

```bash [Kimi Code CLI]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.agents/skills/unuy-ui     # global
```

```bash [Cursor]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.cursor/skills/unuy-ui     # global
```

```bash [Gemini CLI]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.gemini/skills/unuy-ui     # global
```

```bash [OpenCode]
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui .agents/skills/unuy-ui     # this project only
npx giget@latest gh:iiibnuadam/unuy-ui/skills/unuy-ui ~/.config/opencode/skills/unuy-ui     # global
```

:::

| Agent | Project folder | Global folder |
|---|---|---|
| Claude Code | `.claude/skills/unuy-ui` | `~/.claude/skills/unuy-ui` |
| Codex | `.agents/skills/unuy-ui` | `~/.agents/skills/unuy-ui` |
| Antigravity | `.agents/skills/unuy-ui` | `~/.gemini/config/skills/unuy-ui` |
| Kimi Code CLI | `.agents/skills/unuy-ui` | `~/.agents/skills/unuy-ui` |
| Cursor | `.agents/skills/unuy-ui` | `~/.cursor/skills/unuy-ui` |
| Gemini CLI | `.agents/skills/unuy-ui` | `~/.gemini/skills/unuy-ui` |
| OpenCode | `.agents/skills/unuy-ui` | `~/.config/opencode/skills/unuy-ui` |
| GitHub Copilot | `.agents/skills/unuy-ui` | `~/.copilot/skills/unuy-ui` |
| Qwen Code | `.qwen/skills/unuy-ui` | `~/.qwen/skills/unuy-ui` |
| Windsurf | `.windsurf/skills/unuy-ui` | `~/.codeium/windsurf/skills/unuy-ui` |

::: tip One repo, many agents
`.agents/skills/unuy-ui` at the project root is read by Codex, Antigravity, Kimi Code, Cursor, Gemini CLI, Copilot and OpenCode. Add `.claude/skills/unuy-ui` for Claude Code and nearly every agent on the team is covered.
:::

Claude on the web / desktop (claude.ai): zip the `unuy-ui` folder and upload it under **Settings → Capabilities → Skills**.

Then just ask, for example: *"Build a campus news portal with UNUY UI"* or *"Add a Lecturers module like the Students module"*. Skill contents: [`skills/unuy-ui`](https://github.com/iiibnuadam/unuy-ui/tree/main/skills/unuy-ui).

## 2. Connect the `@unuy/mcp` server

The skill tells the agent **how to work**; `@unuy/mcp` gives it the **exact component contracts** extracted from `@unuy/vue` source (props, literal variant values, defaults, `v-model` arguments, emits, slots, exported types, composables) and checks its output with `validate_code`.

### Install & verify

Run in your project root to add `unuy-ui` to Kimi Code CLI (`.kimi-code/mcp.json`), Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`), and VS Code (`.vscode/mcp.json`):

```bash
npx -y @unuy/mcp@latest init                 # all supported clients
npx -y @unuy/mcp@latest init --client kimi   # just one: kimi | claude | cursor | vscode
npx -y @unuy/mcp@latest init --global        # user-level config (every project)
```

Or add it manually to `.kimi-code/mcp.json` (project) / `~/.kimi-code/mcp.json` (global):

```json
{
  "mcpServers": {
    "unuy-ui": {
      "command": "npx",
      "args": ["-y", "@unuy/mcp@latest"]
    }
  }
}
```

Then:

1. **Start a new agent session.** Editing `mcp.json` only applies to new sessions. In Kimi Code CLI, approve **Trust and continue** when prompted for a project-level server, then run `/mcp` to confirm `unuy-ui` is connected.
2. **Test it with one prompt:**

   ```text
   Use the unuy-ui MCP: find the right component for a server-paginated student table
   with frozen columns, then show its exact v-model arguments and required props.
   ```

   The agent calls `search_components` → `get_component_api({ name: "data-table" })` and answers with `manual`, `v-model:page`, `:total`, `:columns`, `pin`, etc. — no guessed prop names.

::: tip Tools load on demand in Kimi Code CLI
By default Kimi Code loads MCP tool schemas on demand through `select_tools`. If you want all 8 UNUY tools visible in the top-level tool list from the first message, add `"deferred": false` to the `unuy-ui` entry in `mcp.json`.
:::

### Workflow the agent follows

With the skill + MCP installed, every UI task follows the same loop:

1. **Discover** — `search_components({ query })` finds existing components, blocks, and composables ("Reach for these" table included). Nothing is rebuilt from scratch.
2. **Read the contract** — `get_component_api({ name })` (or `{ name: "select", component: "SelectItem" }` for multi-part components) returns exact props, required fields, allowed literal values, defaults, `v-model` directives, emits, slots, exported TypeScript types, and composables.
3. **Start from a real example** — `get_component_examples({ name })` for component snippets, `get_page_template({ name: "crud" })` for full pages, `get_starter_guide({ template: "nuxt-starter" })` and `get_guide({ topic: "recipes" })` for project conventions.
4. **Write & validate** — after writing each `.vue` file, the agent calls `validate_code({ code, filename })` and fixes every `error` before finishing. Warnings (raw Tailwind colors, native `<select>`, gradients) are cleaned up too.
5. **Verify the app** — run the project's build/typecheck (`pnpm build`, `npx nuxi typecheck`) and check the page in light, dark, and narrow widths.

| Tool | Purpose |
|---|---|
| `search_components` | Ranked search by name or use case (`"frozen columns pagination table"`, `"login"`, `"empty state"`) |
| `get_component_api` | Source-extracted props, variants, defaults, `v-model`, emits, slots, types, composables |
| `get_component_examples` | Working Vue/Nuxt code examples from these docs |
| `get_page_template` | Full `.vue` pages: `crud`, `dashboard`, `table`, `detail`, `login`, `landing`, `campus`, `settings`, `profile`, `schedule`, `editor`, … |
| `get_design_tokens` | Colors (light/dark), Tailwind utilities, radius scale, fonts from `@unuy/tokens` |
| `get_guide` | `design-rules`, `recipes`, `theming`, `starters`, `installation`, `migration`, `convert-from-react`, `seo-audit` |
| `get_starter_guide` | `AGENTS.md` of `nuxt-starter`, `vue-starter`, `nuxt-landing`, `nuxt-cms` |
| `validate_code` | AST check of component tags, props, variant values, required props, `v-model`, emits, a11y, imports, and design tokens |

### Prompts built into the MCP

The server also exposes three reusable prompts in your client's prompt menu:

- **`build-page`** (`page`, optional `framework`, `template`) — plans and builds a page using the starter conventions and closest page template.
- **`build-crud`** (`entity`, `fields`, optional `server_side`) — generates a SIAKAD-style CRUD: `PageHeader` + `TableToolbar`/`SearchInput` + `DataTable` + `RowActions` + `DynamicForm` dialog + `useConfirm` delete.
- **`migrate-to-unuy`** (`source_code`, optional `source_stack`) — converts an old `unu-design-system`, copied shadcn-vue, or React/Tailwind component to UNUY UI.

### Validate without MCP (CLI or CI)

Every check in `validate_code` also runs from the terminal — useful in CI or before handing off work:

```bash
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue
npx -y @unuy/mcp@latest check src/pages/Home.vue --framework vue
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue --json
```

The command exits with code `1` when there is an `error`-severity issue (unknown component, invalid variant, missing required prop, hex color, legacy/React import, missing `aria-label` on an icon button). Warnings alone exit with `0`.

### Keeping versions in sync

- **In your app:** keep `@unuy/vue` and `@unuy/mcp` on the same version (e.g. both `^0.2.6`). The catalog is generated from `@unuy/vue` source on every release. If your installed `@unuy/vue` differs from the MCP's version, every tool response includes a `versionNote` reminding you to upgrade.
- **Working on the `unuy-ui` repo itself:** run `pnpm dev:mcp` (or `pnpm --filter @unuy/mcp dev`). It watches components, blocks, tokens, docs examples, page templates, starters, and the skill, and regenerates `catalog.json` automatically whenever you save. To make your AI client read live source instead of the bundled JSON, use `"args": ["-y", "@unuy/mcp", "serve", "--live", "--repo", "/path/to/unuy-ui"]`.

### Troubleshooting

- **`unuy-ui` does not appear in `/mcp`:** restart the session after editing `mcp.json`, check that the workspace is trusted (Kimi Code CLI blocks project MCP servers in untrusted folders), and verify the CLI runs with `npx -y @unuy/mcp@latest --version`.
- **Tools are connected but the model does not call them:** mention "Use the unuy-ui MCP tools" in your prompt, or set `"deferred": false` on the server entry.
- **Old `npx` cache:** use `@unuy/mcp@latest` in `args`, or run `npx clear-cache` / pin the exact version matching `@unuy/vue`.

## 3. Put `AGENTS.md` at the project root

The starters already ship it (plus a `CLAUDE.md` that points to it for Claude Code). For other projects, copy it from below. It covers how to use the components, a "reach for these before writing your own" table and the design rules.

## 4. Prompts that work well

```text
Build a CRUD page "Study Programs" in app/pages/dashboard/study-programs.vue.
Follow AGENTS.md. Use the CRUD template from https://unuy-ui.ibnuadam.my.id/templates/
Columns: code, name, faculty, status (badge). Data from GET /api/study-programs?page&search.
```

The agent only has to assemble `PageHeader`, `SearchInput`, `DataTable`, `RowActions`, `DynamicForm` and `useConfirm`, so it writes little code and the result is uniform.

```text
Audit the SEO of / and /kampus in this project, then fix the Critical and High findings.
```

The agent uses `references/seo/audit.md`: it reads the built HTML, gives a score and a list of findings, then fixes `useSeoMeta`, `robots.txt`, the sitemap and JSON-LD. Changes to text users see are proposed first, not applied directly.

## AGENTS.md

<!--@include: ../../../templates/nuxt-starter/AGENTS.md-->
