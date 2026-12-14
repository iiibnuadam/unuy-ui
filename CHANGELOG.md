# Changelog

## 0.2.6

- Sidebar: menu items `rounded-lg` (was pill); the active item (parent or child) is a plain `bg-accent` with green text, normal weight, no outline. Sub-menus show a tree: a line under the parent icon and a dot per child, green on the active child, with the child text lined up with the parent text.
- `FieldSet` / `FieldLegend`: reset the browser fieldset border and padding themselves, so they look right without Tailwind preflight (e.g. inside VitePress). Storybook "Semua Varian" stacks wide components like `Field` instead of squeezing them into narrow columns.
- `RangeCalendar` / `DateRangePicker`: one month name per calendar ("Mei 2026", "Juni 2026") instead of "Mei - Juni 2026", and grey days from the next or previous month are no longer highlighted as part of the range.
- `Tabs` (`segment`): the list background is a little darker (`bg-foreground/6`) so it still shows on the grey content area.
- `DatePicker` / `DateRangePicker`: in a narrow field the date is cut off with "…" instead of spilling past the border.
- `ComboboxInput`: the search box starts empty instead of showing the selected value. Pass `display-value` to bring that back (e.g. when the input itself is the field).
- New `@unuy/mcp` package (`packages/mcp`): an MCP server (`npx -y @unuy/mcp`) that gives AI agents source-extracted component APIs (props, variant values, defaults, `v-model`, emits, slots, types, composables), design tokens, docs examples, full page templates, guides, and a `validate_code` tool that checks `.vue` files against UNUY UI contracts and design rules. Includes `unuy-mcp init` (writes config for Kimi Code CLI, Claude Code, Cursor, VS Code) and `unuy-mcp check <file.vue>`.
- `@unuy/mcp` sync flow: `pnpm dev:mcp` watches components, blocks, tokens, docs, page templates, starters, and skill references and regenerates the catalog on save; `serve --live` / `--catalog` load live or custom catalogs; CI tests catalog freshness and the Release workflow publishes `@unuy/mcp` on every `v*` tag. Full usage guide in Docs → For AI agents.
- Starters (`nuxt-starter`, `vue-starter`, `nuxt-cms`): breadcrumb uses the chevron separator (Dashboard › Halaman). Docs demos too.
- Starters require `@unuy/vue` ^0.2.6. `@unuy/mcp` is released at the same version, with its catalog rebuilt from these changes.

## 0.2.5

- SIAKAD look for admin apps:
  - Controls are 40px tall instead of 46px: `Button` (`sm` 36, `lg` 48, `icon` 40), `Input`, `Select`, `NativeSelect`, `NumberField`, `PasswordInput`, `InputGroup`, `MultiSelect`, `SearchInput`, tabs, the navbar search.
  - `AppShell` paints the content area `bg-muted/60`, so cards and tables stand out white.
  - Sidebar: the active item is light green with a green outline and bold green text; hover is a grey pill with dark text (`--sidebar-accent-foreground` is now the foreground colour). Items are 36px tall.
  - `AppBreadcrumb`: earlier items are muted, the current page normal weight (no more bold).
  - `DataTable`: pagination and the total sit inside the table card; headers are `text-xs font-semibold uppercase` in a darker grey (`text-foreground/75`), sortable ones too.
  - `StatCard`: uppercase label, plain muted icon at the top right.
  - Form controls (`Input`, `Select`, `NativeSelect`, `Textarea`, `NumberField`, `PasswordInput`) are white (`bg-background`) instead of transparent, so filters stay white on the grey content area. Table headers have a `bg-muted` background.
  - Profile menu (`AppNavbar` / `AppShell`): large avatar, full name, "role • module", "Saat ini Anda sedang mengakses", and bordered rows "Ubah Role" (inline list of `user.roles`), "Ubah Modul", "Keluar Sesi". New `ShellUser` fields `roles` and `module`; new emits `changeRole(role)` and `changeModule`.
  - `AuthLayout variant="photo"` puts the form in a white card. `LoginForm` says "Kata Sandi" and has a password placeholder.
- New `ModuleRolePicker` block (`@unuy/vue/blocks/auth`): after SSO, pick a module, then a role in it, in one card (SIAKAD). `v-model:module`, `v-model:role`, `submit({ module, role })`, `back`, Indonesian `labels`.
- `DataTable`: lighter header (half `muted` over the card); pinned header cells (checkbox column, frozen columns) match the rest of the header.
- Search fields are fully rounded with the search icon on the right (`SearchInput`, the navbar "Aksi Cepat" button, `ListEditor` search); form inputs keep `rounded-lg`.
- `AppShell` / `AppBreadcrumb`: `breadcrumbSeparator` / `separator` prop, `slash` (default) or `chevron`.
- New `table` block (`@unuy/vue/blocks/table`): `TableStats` (status tiles in `success` / `warning` / `info` / `destructive` tones; `selectable` turns them into quick filters through `v-model`) and `TableToolbar` ("Filter" label, filters in the slot, search on the right with `v-model:search`). Docs: a Table block page with a SIAKAD "Status Semester" example; the `Table` component demo sits in a white card.
- Starters require `@unuy/vue` ^0.2.5 and get a welcome banner on the dashboard. Docs: login example with email + Google, new module picker example.
- `nuxt-starter` and `nuxt-cms` follow the SIAKAD layout: every page and layout lives in `app/` (`app/pages`, `app/layouts`), and `layers/<feature>` keeps only the module's logic (components, composables, services, schemas, types, mocks, tests). Routes are unchanged. Docs, the starters' `AGENTS.md` and the skill describe the new layout. Existing apps can keep pages in layers; Nuxt loads both.
- `nuxt-starter` and `vue-starter` include the TipTap packages, so their build no longer warns `IMPORT_IS_UNDEFINED ... @tiptap/vue-3` (`DynamicForm` can render a rich-text field). The editor stays in a lazy chunk: pages without a rich-text field don't load it.
- Bilingual `nuxt-landing` ships a `.env.example` with `NUXT_PUBLIC_I18N_BASE_URL`, the site's public URL for `hreflang` and canonical links.

## 0.2.4

- Fix: `nuxt-starter`, `vue-starter` and `nuxt-cms` failed `build` outside this repo (`"useEditor" is not exported by "@tiptap/vue-3"`). `DynamicForm` lazy-loads `RichTextEditor`, whose named TipTap imports broke the bundle of apps without TipTap. `RichTextEditor` now uses a namespace import, so apps that never render a rich-text field build without installing TipTap.
- `nuxt-cms` lists the TipTap packages it needs for the post editor.
- The Nuxt starters (`nuxt-starter`, `nuxt-landing`, `nuxt-cms`) include `typescript` and `vue-tsc`, so `pnpm typecheck` works in a fresh project.
- Starters require `@unuy/vue` ^0.2.4.

## 0.2.3

- `create-unuy-ui-app` asks whether the landing page should be bilingual (`--i18n` / `--no-i18n`). Yes sets up @nuxtjs/i18n: Indonesian at `/`, English at `/en`, English copy in `app/data/en/`, an EN / ID switch in both navbars, `hreflang` and `<html lang>` from `useLocaleHead()`.
- `nuxt-landing` keeps every piece of UI text in `app/data/` (headings, form labels, menu aria-labels, footer) and reads it through `useContent()`. The campus logo is bundled in `public/img/` instead of a hashed SIAKAD URL. Requires `@unuy/vue` ^0.2.3.
- `LandingNavbar` and `CampusNavbar`: new `actions` slot (always visible, before the CTA; the campus one passes `{ solid }`) and `menuLabels: { open, close }` for the mobile button.
- `ContactSection`: new `labels: { name, email, message, submit }`. `PricingSection`: new `popularLabel`.
- Docs are bilingual: English at the root (default) and Bahasa Indonesia under `/id/`, with a language switcher, translated navigation and search, and `hreflang` links between the two. Component examples keep their Indonesian UI copy. The AI skill's API reference is now generated from the English pages.

## 0.2.2

- Starters require `@unuy/vue` ^0.2.2 (they mount `LoaderProvider`). Design rule 10 now points to `Illustration` / `EmptyState` / `Loader` instead of banning illustrations.
- New `Illustration`: the UNU line illustrations used across SIAKAD, OBA, Portal and PMB, bundled in the package (12 names: `empty`, `search`, `documents`, `tasks`, `locked`, `success`, `error`, `warning`, `danger`, `document-warning`, `document-parse`, `connection-error`; ~66 KB in all, each loaded only when shown). Apps no longer need their own copies in `public/`.
- `EmptyState` shows the `empty` / `search` illustration by default (so do `DataTable` and `ListEditor`); new prop `illustration` picks another, `icon` brings back the icon circle. `useConfirm` and `ErrorPage` take `illustration` too.
- New `Loader`, `LoaderProvider` and `useLoader()`: a waiting screen with the UNU emblem in a spinning ring (or the `tasks` illustration), inline or fullscreen. `useLoader().wrap(fn, { title })` shows it while `fn` runs. The starters mount `LoaderProvider`.
- `AppLogo` bundles the UNU emblem instead of loading it from a hashed SIAKAD URL that broke on every SIAKAD deploy.
- Sidebar: menu items, sub-items and item actions are pill-shaped on hover and focus too, matching the active item (they were `rounded-md` until active).
- `AuthLayout variant="photo"` follows the SIAKAD login: 7:5 photo / form split, muted right panel, footer bar (slot `footer`), new `imageAlt` prop. The Nuxt and Vue starters use it with the UNU building photo (`public/img/unu-building.jpg`).
- Docs: UNUY UI wordmark with the UNU Yogyakarta emblem, Bricolage Grotesque for the wordmark and headings, favicon and apple-touch icon, SEO (canonical, Open Graph and Twitter tags with a share image, sitemap, robots.txt, `noindex` on demo frames), and a Tech Stack page listing every dependency with its version and role.
- AI agents: `llms.txt` / `llms-full.txt` are replaced by the `unuy-ui` skill, which now carries the full API (`references/api/`, generated from the docs on every build). Install it into Claude Code, Codex, Antigravity, Kimi Code, Cursor, Gemini CLI, Copilot, OpenCode and others with `npx skills add iiibnuadam/unuy-ui`; the docs list the manual folder for each agent.
- Storybook covers every component (Chart, Device, Form, Message Scroller, Questionnaire and Sidebar were missing) and every block (fullscreen page stories). The docs pages of those six components now have live demos too.
- Skill: SEO audit and fixes for public pages (`references/seo/`), adapted from Kedata's `kedata-seo` / `claude-seo` v2.5.0 (MIT) to the Nuxt starters: `useSeoMeta`, prerender/SSR, `robots.txt`, sitemap, campus JSON-LD.
- Skill: migration and conversion guides are bundled (`references/api/migration.md`): old `unu-design-system` layer → UNUY UI, and React / Vue / HTML vibe code → the UNUY stack.
- `Calendar` / `DatePicker` month and year pickers and the `DataTable` rows-per-page picker use `Select` instead of the browser `<select>`, so their option lists follow the tokens. `NativeSelect` stays exported for old code but is marked as not used.
- `nuxt-starter` and `nuxt-cms` use Nuxt layers: `layers/base` (API client, Pinia auth store, layouts, login, TanStack Query, mock route) plus one folder per module (`layers/students`, `layers/posts`) with its pages, components, composables, services, zod schemas, types, MSW mocks and Vitest tests. Data flows page → composable (TanStack Query) → service → `api()`. The mock API is MSW handlers served by Nuxt (`NUXT_MOCK=false` to turn it off), the same handlers the tests use. Public CMS pages wait for their data during SSR so articles are in the HTML.

## 0.2.1

- Tokens: dark-mode `--primary`, `--ring`, `--sidebar-primary` and `--sidebar-ring` use `unu-700` instead of `unu-600`, so white text on primary buttons meets WCAG AA (contrast 5.0, was 3.3).
- Docs: the Theming & Token page shows every token live from `theme.css`: the UNU green scale, gold and landing palettes, semantic tokens in light and dark with WCAG contrast, radius, typography, dark-mode setup, and a theme playground that writes the CSS override for you.
- New blocks: `ProfileHeader` + `ProfileDetails` (profile page), `NotificationBell` + `NotificationList` (navbar bell with popover, inbox), `WeeklySchedule` (class timetable; agenda list on mobile), `OnboardingChecklist` (steps with progress).
- Storybook (`apps/storybook`, `pnpm dev:storybook`): 195 stories generated from the docs pages, with a Controls panel for each component's props and a "Semua Varian" grid. Deployed with the docs at `/storybook/`.
- Docs: components are one list grouped by category (Form & Input, Data Display, Feedback, Overlay, Navigation, Layout, Chat); every example has Preview / Code tabs and a Desktop / Tablet / Mobile switch (block demos get real breakpoints); component pages embed the Storybook playground and variant grid.
- New package `create-unuy-ui-app`: `npx create-unuy-ui-app@latest` asks for a folder and a starter (dashboard Nuxt/Vue, landing page, CMS), downloads it and installs dependencies (pnpm by default, `--pm npm|yarn|bun`).
- Docs: every install command has pnpm / npm / yarn / bun tabs.
- Fix `useConfirm`: clicking the confirm button resolved `false` (the dialog closed before the click handler ran), so confirmed actions never ran.
- Fix `DynamicForm`: `initialValues` were not shown in text, number, email and textarea fields, so edit forms opened empty.
- Fix `AppSidebar`: only the most specific menu item is active (`/dashboard` is no longer highlighted on `/dashboard/students`). New helper `activePath(nav, path)`.
- Fix `HeaderDetail`: outline buttons in the `actions` slot were white on white.
- Fix `DataTable`: a column with `header: ''` caused an SSR hydration mismatch.
- `DynamicForm` loads the rich-text editor (TipTap, ~400 KB) only when a form has a `richtext` field.
- New starters: `nuxt-landing` (product landing + campus/PMB page, contact form, SEO) and `nuxt-cms` (news portal: admin editor with draft/publish + public site, server-side HTML sanitizing).
- Agent skill `skills/unuy-ui` (`npx skills add iiibnuadam/unuy-ui`): picks the right starter, component lookup, design rules, recipes.
- Starters: both admin starters are now a working Data Mahasiswa app (login + auth guard, dashboard, CRUD list, detail, settings, API layer with a mock backend). The docs show the full folder tree and how to add a module.

## 0.2.0

- `DataTable`: freeze columns left/right (`pin`), row selection (`selectable`, `rowKey`, v-model `selection`), v-model `columnVisibility`, `maxHeight` with sticky header, `dense`, `striped`.
- New campus landing blocks in the style of the public UNU sites (web-unu, web-pmb, ortu-asuh): `CampusNavbar`, `CampusHero`, `CampusSection`, `FeatureTiles`, `ChecklistMedia`, `ProgramCards`, `QuoteCarousel`, `GalleryCarousel`, `CampusFooter`, `StickyCta`, `WhatsAppFab`.
- `@unuy/tokens`: marketing palette `ink`, `ink-light`, `landing`, `gold-dark`, `straw`, and `font-display` (Philosopher).
- `Button` variant `gold`. `Table` accepts `containerClass`.
- Docs: a page with a live demo for every shadcn-vue component (65), campus landing demo, freeze-column demo.
- Visual base aligned with the UNU Figma (Preline UI kit + UNU tokens): controls 46px tall (`Button`, `Input`, `Select`, `NativeSelect`, `NumberField`, `InputGroup`, `SearchInput`, `MultiSelect`) with `rounded-lg`; menus use `rounded-lg` items, uppercase section labels; table headers uppercase/muted with roomier cells; `Card` `shadow-2xs`; dialogs `rounded-xl`.
- **Breaking (visual):** button sizes follow the Figma scale (`sm` 38px, `default` 46px, `lg` 62px, `xs` 28px; `icon*` match). Use `size="xs"` or `size="sm"` where a compact look is needed.
- `Switch`: Preline size (44×24) by default, `size="sm"` for the old one, `icons` shows ✕/✓.
- `ConfirmDialog`: centered layout with an icon circle; new `variant: 'warning'`.
- `HeaderDetail`: `fields` info strip (status / URL / last update), `title` optional.
- `AppShell`: navbar search box "Aksi Cepat ⌘K" on the left, breadcrumb moved into the page body, "Masuk sebagai" header in the user menu, new slots `sidebar-context`, `navbar-actions`, `user-menu`; active sub-menu item gets a left bar.
- `@unuy/tokens` aligned with the Figma colors: `unu-*` = Tailwind green, `primary` #15803d (hover unu-800), text #1f2937, borders #e2e8f0, radius 8px.
- `Checkbox` shows a dash for `indeterminate`.
- `Badge` rewritten to the Figma spec: variants `default`, `soft`, `secondary`, `outline`, `destructive`, `success`, `warning`, `info`; `size: 'sm' | 'default' | 'lg'` (18/28/38px); `shape: 'rounded' | 'pill'`. **Breaking (visual):** the default badge is now 28px.
- `DialogHeader` is centered (title + subtitle), as in the Figma form modals.
- Auth: `AuthLayout variant="photo"` (full campus photo, welcome text in `#intro`, copyright footer) and new `RoleSelector` ("Pilih Hak Akses"). `ErrorPage` takes `image` and `homeLabel`.
- New components from the Figma DS: `Rating`, `Timeline`, `TreeView` (reka-ui Tree, `checkable`), `PasswordInput` (strength bar + rule checklist), `ListEditor`.
- `Alert`: `appearance` (`soft` default, `solid`, `outline`), `shape: 'pill'`, `dismissible` + v-model `open`, slot `actions`. **Breaking (visual):** `destructive` is now a soft red box instead of white with red text.
- `Tabs`: `TabsList variant` (`segment` default, `underline`, `pills`, `pills-gray`, `text`) and `fill`, `TabsTrigger count`, vertical orientation.
- New: `DateRangePicker`, `ChangeDiff`, `ImportDialog`. `DataTable` `rowClass`.
- New block `editor`: `EditorLayout` for full-page content editors (aside settings or live preview).
- `FileUpload`: `progress` and `fileErrors` per file, `maxFiles`, `label` / `browseLabel`, `invalid`. `useConfirm` takes `icon`.
- `DataTable`: v-model `pageSize` + `pageSizeOptions` select, `rowClick` event, footer reads "Menampilkan 1–10 dari N data".
- More props: `SearchInput` `debounce` / `disabled`; `StatCard` `loading` / `href` / default slot; `RowActions` `disabled` / `align`; `MultiSelect` `max` / `invalid` / `id`; `DatePicker` `invalid` / `id`.
- New block `settings`: `SettingsLayout`, `SettingsSection`, `SettingsRow`.

## 0.1.0

First release of UNUY UI as an npm package (replaces the `unu-design-system` Nuxt layer).

- `@unuy/tokens`: Tailwind v4 theme — UNU green as `primary`, `success`/`warning`/`info`, `unu-*` scale, gold accents, dark mode.
- `@unuy/vue`: all shadcn-vue components (reka-ui) tuned to UNU rules; `Button` `loading` + `success`; status variants on `Badge`/`Alert`; pill active state in `Sidebar`; scrollable `Dialog`.
- New components: `DataTable`, `DynamicForm`, `ConfirmDialogProvider` + `useConfirm`, `DatePicker`, `FileUpload`, `RichTextEditor`, `MultiSelect`, `SearchInput`, `EmptyState`, `PageHeader`, `RowActions`, `StatCard`, `HeaderDetail`, `CommandPalette`, `ChatWidget`, `AppLogo`, `Blockquote`, `AvatarGroup`, `DesktopDevice`/`MobileDevice`.
- Blocks: `AppShell`, auth (`AuthLayout`, `LoginForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `OtpForm`, `ModuleSelector`), landing sections, `ErrorPage`.
- Nuxt module `@unuy/vue/nuxt` (auto-import with `Ui` prefix, optional component allow-list).
- Starters: Nuxt 4 and Vue + Vite. Docs site with templates, `llms.txt` and `llms-full.txt`.
