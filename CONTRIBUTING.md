# Contributing to UNUY UI

Thanks for helping. This page is the process: how to propose a change, what a pull request needs, and how releases happen. The technical steps (where files go, how to add a component, which checks to run) are in [AGENTS.md](./AGENTS.md), which agents and people follow alike.

## Before you start

- **Small fix** (typo, style bug, a wrong default): open a pull request directly.
- **New component or block, new prop, or a change in behavior:** open an issue first ([Component / block request](https://github.com/iiibnuadam/unuy-ui/issues/new?template=component-request.yml)) so we agree on the API before you write it. A prop name is hard to take back once apps depend on it.
- **Bug:** open a [bug report](https://github.com/iiibnuadam/unuy-ui/issues/new?template=bug.yml) with a minimal reproduction.

## Setup

Node ≥ 22.19 (`nvm use`) and pnpm 10.

```bash
pnpm install
pnpm --filter @unuy/vue build   # the starters and docs use the built package
pnpm dev:docs                   # docs + live demos
pnpm dev:storybook              # stories generated from the docs pages
```

## Workflow

1. Branch from `main`: `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>`.
2. Make the change following [AGENTS.md](./AGENTS.md): rules, "Menambah komponen", and the checks at the end.
3. Commit with [Conventional Commits](https://www.conventionalcommits.org): `feat: …`, `fix: …`, `docs: …`, `refactor: …`, `chore: …`. Add `!` for a breaking change (`feat!: rename Button size "md" to "default"`).
4. Open a pull request to `main` and fill in the template. CI must pass; a maintainer reviews it.

## What every change needs

| You changed | Also update |
| --- | --- |
| A component in `packages/vue/src/components/ui/` | Its docs page `apps/docs/components/<name>.md` (demo + props table), in English **and** `apps/docs/id/components/<name>.md` |
| A block in `packages/vue/src/components/blocks/` | `apps/docs/blocks/<group>.md` and `apps/docs/id/blocks/<group>.md`; any starter in `templates/` that uses the block must still build |
| A new component or block agents should use | The "Reach for these" table in `templates/*/AGENTS.md` and `skills/unuy-ui/references/components.md` |
| Colors, radius, fonts | Only `packages/tokens/theme.css`, never hex or oklch in a component |
| A starter in `templates/` | Its `AGENTS.md`, and `apps/docs/guide/starters.md` (+ `id/`) if the structure changed |
| Anything a user would notice | A line in `CHANGELOG.md` under `## Unreleased` |

Run `pnpm --filter docs build` before pushing: it also builds Storybook and regenerates `skills/unuy-ui/references/api/`. Commit those files; CI fails when they are stale.

## API rules

- **Don't break apps.** Add props instead of renaming or removing them. If a rename is needed, keep the old prop working for one minor release, mark it `@deprecated` in its JSDoc, and note it in the changelog.
- shadcn-vue components keep their upstream API; UNU tweaks are styling and extra optional props.
- Default text is Indonesian and every visible string can be overridden through a prop (that is what lets a site be bilingual).
- Tokens only, accessible markup (real buttons and links, labels, `aria-label` on icon-only buttons), SSR-safe (no `window`/`document` at module scope).

## Releases (maintainers)

Versions follow semver. Until 1.0, a breaking change bumps the minor (`0.3.0`), everything else the patch (`0.2.4`). All packages in `packages/` share one version.

1. Rename `## Unreleased` in `CHANGELOG.md` to the new version and bump `version` in every `packages/*/package.json`.
2. If starters need the new version, raise `@unuy/vue` in `templates/*/package.json`.
3. Push to `main`, then `git tag vX.Y.Z && git push origin vX.Y.Z`. The Release workflow publishes to npm through Trusted Publishing.

## Code of conduct

Be kind and specific in reviews; critique the code, not the person.
