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

Run in your project root to write the MCP config for Kimi Code CLI (`.kimi-code/mcp.json`), Claude Code (`.mcp.json`), Cursor (`.cursor/mcp.json`), and VS Code (`.vscode/mcp.json`):

```bash
npx -y @unuy/mcp@latest init                 # all supported clients
npx -y @unuy/mcp@latest init --client kimi   # just one: kimi | claude | cursor | vscode
```

Or add it manually to `.kimi-code/mcp.json` (project) / `~/.kimi-code/mcp.json` (global):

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

Restart the agent session (in Kimi Code CLI, check `/mcp`). The agent gets:

- `search_components` — find the right component or block by name or use case.
- `get_component_api` — exact props, variant values, defaults, `v-model` arguments, emits, slots, exported types, and composables, extracted from `@unuy/vue` source.
- `get_component_examples` / `get_page_template` — working component examples and full `.vue` page templates (`crud`, `dashboard`, `table`, `landing`, `campus`, …).
- `get_design_tokens` / `get_guide` / `get_starter_guide` — tokens, design rules, recipes, and starter conventions.
- `validate_code` — checks generated Vue/Nuxt code for wrong props, invalid variants, missing required props, missing `aria-label` on icon buttons, hardcoded colors, legacy imports, and other UNUY rule violations.

You can also validate files without an MCP client (for example in CI or a pre-finish check):

```bash
npx -y @unuy/mcp@latest check app/pages/dashboard/students.vue
```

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
