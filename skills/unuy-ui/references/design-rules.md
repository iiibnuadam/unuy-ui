# UNUY UI design rules

<!-- Copied from templates/nuxt-starter/AGENTS.md. Keep in sync. -->

1. **Tokens only.** `bg-primary`, `text-muted-foreground`, `border-border`, `bg-success/15 text-success`. No hex/oklch/arbitrary colors, no new brand colors (no purple/orange/pink).
2. **Shape:** buttons, inputs, selects, tables, dialogs `rounded-lg`; cards `rounded-xl`; banners `rounded-2xl`; search inputs, badges and active nav items `rounded-full`.
3. **Shadow:** only `shadow-xs` (controls), `shadow-sm` (cards), `shadow-lg` (dialogs, popovers).
4. **Type:** UI text `text-sm`; page titles `text-base font-semibold`; buttons `font-semibold`, table headers `text-xs font-semibold uppercase` (built into `DataTable`).
5. **Spacing:** page padding `p-4`/`p-6`, cards and dialogs `p-6`, form grids `grid md:grid-cols-2 gap-4`.
6. **Data page order** (the app shell paints the content area `bg-muted/60`; cards and tables are white `bg-card`): Breadcrumb → PageHeader (+ CTA) → filters + SearchInput → DataTable (total + pagination built in) → Dialog/Sheet.
7. **Every async view handles loading, error and empty.** `DataTable` does this when you pass `loading`, `error`, `searchActive`.
8. Primary actions have an icon + text (`<UiButton><Plus /> Tambah Data</UiButton>`). Destructive actions confirm first.
9. Accessible: real `<button>`/`<a>`, labels on inputs, `aria-label` on icon-only buttons.
10. No gradients except `HeaderDetail`, CTA banners and the dashboard welcome banner (`from-unu-900 to-unu-700`), no glassmorphism. Illustrations only from `Illustration` / `EmptyState` / `Loader` (empty, success, waiting states), never copied PNGs or stock art.
11. UI copy in Indonesian.

