# Contributing to UNUY UI

Anyone building UNU apps can contribute code: fix a bug, improve a component, add a new component, block, page template or starter, or fix the docs. This page shows how for each kind of change, what a pull request needs, and how releases happen. The repo rules (layout, coding style, the full list of checks) are in [AGENTS.md](./AGENTS.md); agents and people follow the same file.

## What you can contribute

| Kind | Where it lives | Steps |
| --- | --- | --- |
| Bug fix or improvement | anywhere | [Fix something](#fix-something) |
| New component | `packages/vue/src/components/ui/<name>/` | [Add a component](#add-a-component) |
| New or changed block | `packages/vue/src/components/blocks/<group>/` | [Add or change a block](#add-or-change-a-block) |
| Page template (full example page) | `apps/docs/examples/<Name>Page.vue` | [Add a page template](#add-a-page-template) |
| Starter (boilerplate project) | `templates/<name>/` | [Add or change a starter](#add-or-change-a-starter) |
| MCP server / code validator | `packages/mcp/` | [Keep `@unuy/mcp` in sync](#keep-unuymcp-in-sync) |
| Docs, typo, translation | `apps/docs/` (English) and `apps/docs/id/` (Indonesian) | Edit both languages, open a PR |

You don't need permission to start. For a **new** component, block or starter, or a prop that changes how something behaves, opening a [proposal issue](https://github.com/iiibnuadam/unuy-ui/issues/new?template=proposal.yml) first is a good idea: we agree on the name and API before you spend time on it. Found a bug you can't fix yourself? [Report it](https://github.com/iiibnuadam/unuy-ui/issues/new?template=bug.yml).

## Setup

Node ≥ 22.19 (`nvm use`) and pnpm 10.

```bash
git clone https://github.com/iiibnuadam/unuy-ui && cd unuy-ui   # or your fork
pnpm install
pnpm --filter @unuy/vue build   # the starters and docs use the built package
pnpm dev:docs                   # docs + live demos at http://localhost:5173/unuy-ui/
pnpm dev:storybook              # stories generated from the docs pages
```

After changing the library, run `pnpm --filter @unuy/vue build` again to see the change in the docs and starters.

## Workflow

1. Branch from `main` (or fork, then branch): `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>`.
2. Make the change with the steps below.
3. Commit with [Conventional Commits](https://www.conventionalcommits.org): `feat: …`, `fix: …`, `docs: …`, `refactor: …`, `chore: …`. Add `!` for a breaking change (`feat!: rename Button size "md" to "default"`).
4. Add a line to `CHANGELOG.md` under `## Unreleased` (create the heading if it isn't there) for anything an app developer would notice.
5. Run `pnpm --filter docs build`. It also builds Storybook and regenerates `skills/unuy-ui/references/api/`; commit those files, CI fails when they are stale.
6. Open a pull request to `main` and fill in the template. CI must pass; a maintainer reviews it.

## Fix something

1. Reproduce it in the docs demo, Storybook or a starter.
2. Fix it where all callers go through (the component, not each page that uses it).
3. If the bug is in logic (a composable, a parser, a formatter), add a test in `packages/vue/src/__tests__/` (Vitest + jsdom, run with `pnpm --filter @unuy/vue test`).
4. Check it in light **and** dark mode, and on a narrow screen if it is layout.

## Add a component

Follow "Menambah komponen" in [AGENTS.md](./AGENTS.md#menambah-komponen). In short:

1. `packages/vue/src/components/ui/<name>/<Name>.vue` + `index.ts` that exports it. `src/index.ts` and the Nuxt auto-import are generated at build time, so don't edit them.
2. Docs page `apps/docs/components/<name>.md` (a `<Demo>`, a code fence, a props table) and its Indonesian copy in `apps/docs/id/components/`. Add the name to a category in `apps/docs/scripts/categories.mjs`.
3. Storybook stories are generated from the docs page; check them with `pnpm dev:storybook`.
4. If agents should reach for it, add it to the "Reach for these" table in `templates/*/AGENTS.md` and `skills/unuy-ui/references/components.md`.

## Add or change a block

A block is a larger page piece built from components (navbar, hero, login form, settings page…).

1. Put it in an existing group (`blocks/landing/`, `blocks/campus/`, `blocks/auth/`…) or create `blocks/<group>/` with an `index.ts`. Shared prop types go in the group's `types.ts`.
2. Everything is data-driven: content comes in through props, every visible string has an Indonesian default that a prop can override (sites can then be bilingual), and slots cover the parts apps need to customize.
3. Docs: add a row to the table in `apps/docs/blocks/<group>.md` and `apps/docs/id/blocks/<group>.md` with a `<Demo>`. A new group also needs a sidebar entry in `apps/docs/.vitepress/config.ts` (the `blocks/` sidebar).
4. Changing an existing block: keep current props working (see [API rules](#api-rules)), then build every starter that uses it (`grep -r "Ui<BlockName>" templates/`).

## Add a page template

Page templates are complete example pages people copy (CRUD, detail, dashboard, landing…).

1. `apps/docs/examples/<Name>Page.vue`, built only from `Ui*` components and blocks, with realistic Indonesian sample data.
2. `apps/docs/preview/<name>.md` that renders it full-page (copy `preview/landing.md`).
3. A section in `apps/docs/templates/index.md` and `apps/docs/id/templates/index.md`: `<Demo src="/preview/<name>" />` plus the `<<< ../examples/<Name>Page.vue` code block.

## Add or change a starter

Starters are the projects `create-unuy-ui-app` downloads.

1. A starter is a normal app in `templates/<name>/` with `package.json` (it depends on a published `@unuy/vue` version, e.g. `^0.2.3`), an `AGENTS.md` (copy one from another starter and adjust "Project conventions") and `CLAUDE.md` containing `@AGENTS.md`.
2. All copy goes in data files (`app/data/`), not in page templates.
3. A new starter: add it to `TEMPLATES` in `packages/create-unuy-ui-app/index.mjs`, to the build step in `.github/workflows/ci.yml`, and to `apps/docs/guide/starters.md` + `apps/docs/id/guide/starters.md`.
4. `pnpm --filter <package-name> build` must pass. If the starter needs an unreleased library change, say so in the PR: it can only merge together with that release.

## Keep `@unuy/mcp` in sync

`@unuy/mcp` has **no hand-written component API list**. Its catalog (`packages/mcp/src/generated/catalog.json` for tests, `packages/mcp/dist/generated/catalog.json` for publishing) is extracted automatically from the repo on every build:

| What you update | How it reaches `@unuy/mcp` |
| --- | --- |
| Component or block (`packages/vue/src/components/{ui,blocks}/<name>/`) | Props, `withDefaults`, `defineModel`, `defineEmits`, slots, JSDoc, `cva()` variants, exported types, and composables are read by the TypeScript compiler + `@vue/compiler-sfc` |
| Design tokens (`packages/tokens/theme.css`) | `:root`, `.dark`, and `@theme inline` become `get_design_tokens` |
| Component/block docs (`apps/docs/components/*.md`, `apps/docs/blocks/*.md`) | Description and ```vue code fences become `get_component_examples` |
| Page template (`apps/docs/examples/<Name>Page.vue`) | Full `.vue` source becomes `get_page_template` |
| Starter (`templates/<name>/AGENTS.md`, `package.json`) | Becomes `get_starter_guide` |
| Skill references (`skills/unuy-ui/references/*.md`) and guides (`apps/docs/guide/*.md`) | Design rules, recipes, theming, and migration become `get_guide`; the "Reach for these" table boosts `search_components` |

**While editing**, run the watcher so the MCP catalog rebuilds automatically whenever you save:

```bash
pnpm dev:mcp   # tsc once, then watch components, blocks, tokens, docs, examples, skill, starters
```

To test an MCP client against live source instead of the bundled JSON, pass `--live` (`unuy-mcp serve --live --repo /path/to/unuy-ui`, or `UNUY_MCP_LIVE=1`).

**Before opening or updating a PR** that touches any of those paths:

```bash
pnpm --filter docs build          # regenerates skills/unuy-ui/references/api (commit it)
pnpm --filter @unuy/mcp build     # regenerates dist/ + src/generated/catalog.json
pnpm --filter @unuy/mcp test      # fails if the bundled catalog is stale or misses a component/template/starter
```

`catalog.json` itself is gitignored (CI and `prepack` rebuild it), so you don't commit generated JSON. If you add a new validator rule or extractor capability, add a test in `packages/mcp/test/` and document it in `packages/mcp/README.md` and `apps/docs/guide/ai-agents.md` (+ `apps/docs/id/guide/ai-agents.md`).

## API rules

- **Don't break apps.** Add props instead of renaming or removing them. If a rename is needed, keep the old prop working for one minor release, mark it `@deprecated` in its JSDoc, and say how to migrate in the changelog.
- shadcn-vue components keep their upstream API; UNU tweaks are styling and extra optional props.
- Default text is Indonesian and every visible string can be overridden through a prop.
- Tokens only (`bg-primary`, `text-muted-foreground`); colors, radius and fonts change only in `packages/tokens/theme.css`.
- Accessible markup (real buttons and links, labels, `aria-label` on icon-only buttons) and SSR-safe code (no `window`/`document` at module scope).
- No new runtime dependency for something a few lines can do. Heavy libraries stay optional `peerDependencies`.

## Review

A maintainer checks that the change fits the design rules, the API is consistent with similar components, docs exist in both languages, and CI is green. Small fixes usually merge quickly; new components may get a round of naming and API comments.

## Releases (maintainers)

Versions follow semver. Until 1.0, a breaking change bumps the minor (`0.3.0`), everything else the patch (`0.2.4`). All packages in `packages/` share one version.

1. Rename `## Unreleased` in `CHANGELOG.md` to the new version and bump `version` in every `packages/*/package.json` (`tokens`, `vue`, `mcp`, `create-unuy-ui-app`).
2. If starters need the new version, raise `@unuy/vue` in `templates/*/package.json`.
3. Push to `main`, then `git tag vX.Y.Z && git push origin vX.Y.Z`. The Release workflow runs `@unuy/vue` and `@unuy/mcp` tests, rebuilds every package (regenerating the MCP catalog from the tagged source), and publishes `tokens`, `vue`, `create-unuy-ui-app`, and `mcp` to npm through Trusted Publishing. (For a brand-new package, publish it once manually with `npm publish --access public` from `packages/<name>` after `pnpm build`, then add `.github/workflows/release.yml` as its Trusted Publisher on npmjs.com.)

## Code of conduct

Be kind and specific in reviews; critique the code, not the person.
