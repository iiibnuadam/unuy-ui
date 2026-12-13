## What & why

<!-- What does this change, and why? Link the issue: Closes #123 -->

## Type

- [ ] Bug fix
- [ ] New component / block / prop
- [ ] Breaking change (prop renamed or removed, behavior changed)
- [ ] Docs / starter / tooling only

## Screenshots

<!-- For visual changes: before / after, light and dark. Delete if not visual. -->

## Checklist

- [ ] Follows the rules in [AGENTS.md](https://github.com/iiibnuadam/unuy-ui/blob/main/AGENTS.md): tokens only, no `any` in public props, Indonesian default text overridable by props, accessible markup
- [ ] Docs updated in English **and** Indonesian (`apps/docs/…` and `apps/docs/id/…`)
- [ ] Starters that use the changed component or block still build
- [ ] `pnpm --filter docs build` run and the regenerated `skills/unuy-ui/references/api/` committed
- [ ] `CHANGELOG.md` has a line under `## Unreleased`
- [ ] Breaking change: old prop kept as `@deprecated`, or the changelog says how to migrate
