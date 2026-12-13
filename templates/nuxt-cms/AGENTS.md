# UNUY UI — rules for AI agents

This project uses **UNUY UI** (`@unuy/vue`): shadcn-vue + reka-ui tuned to the UNU design system.
Docs: https://iiibnuadam.github.io/unuy-ui · Agent skill with the full API: `npx skills add iiibnuadam/unuy-ui`
Exact component APIs + code validation via MCP: `npx -y @unuy/mcp@latest init --client kimi` (or `claude` / `cursor` / `vscode`), or `npx -y @unuy/mcp@latest check <file.vue>`.

## Stack
Vue 3 (`<script setup lang="ts">`, Composition API only) · Tailwind CSS v4 · `@lucide/vue` icons · TypeScript strict.

## Using components
- **Nuxt:** every component is auto-imported with the `Ui` prefix: `<UiButton>`, `<UiDataTable>`, `<UiAppShell>`. Composables too: `useConfirm()`, `toast`.
- **Vue:** import per component: `import { Button } from '@unuy/vue/button'`, blocks from `@unuy/vue/blocks/<name>`.
- Never copy component source into the project or rebuild a component that exists. Check the list below first.
- Base components keep the shadcn-vue API — shadcn-vue examples work as-is.

## Reach for these before writing your own
| Need | Use |
|---|---|
| App layout (sidebar, navbar, breadcrumb, ⌘K) | `AppShell` (`nav`, `currentPath`, `breadcrumbs`, `link`) |
| Login / forgot / reset / OTP / pick module / pick role | `AuthLayout` (`split`/`photo`/`centered`), `LoginForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `OtpForm`, `ModuleRolePicker` (module + role in one card, SIAKAD SSO), `ModuleSelector`, `RoleSelector` |
| Page title + "Tambah" button | `PageHeader` (slot `actions`) |
| Search box | `SearchInput` (v-model, `debounce` ms) |
| Table with loading / empty / not-found / total / pagination | `DataTable` (`columns`, `data`, `loading`, `error`, `searchActive`, `manual`, `total`, v-model `page`, v-model `page-size` + `page-size-options`, `@row-click`) |
| Wide table: frozen columns, row checkboxes, hidden columns, fixed height | `DataTable` `pin="{ left: ['nim'], right: ['actions'] }"` (give pinned columns a `size`), `selectable` + `row-key` + v-model `selection`, v-model `column-visibility`, `max-height`, `dense`, `striped` |
| Status tiles that filter the table, filter bar with search on the right (SIAKAD) | `TableStats` (`items: { key, label, value, hint?, tone? }[]`, `selectable`, v-model) + `TableToolbar` (v-model `search`, filters in the slot), from `@unuy/vue/blocks/table` |
| ⋯ menu per row | `RowActions` (`actions: [{ label, icon, onSelect, variant }]`) |
| "Are you sure?" | `await useConfirm()({ title, variant: 'destructive' })` — `ConfirmDialogProvider` is mounted in app.vue |
| Form from a config + zod schema | `DynamicForm` (`fields`, `schema`, `initialValues`, `@submit`) |
| Date / date range | `DatePicker` (v-model ISO `YYYY-MM-DD`) · `DateRangePicker` (v-model `{ start, end }`) · time: `<UiInput type="time">` |
| Multi select / filter | `MultiSelect`, `Combobox`, `Select` |
| Upload | `FileUpload` (`multiple`, `max-files`, per-file `progress` / `file-errors`) · rich text: `RichTextEditor` |
| Empty state | `EmptyState` (`variant="empty"` or `"search"`); it shows the standard UNU illustration |
| Illustration (empty, success, locked, error…) | `Illustration name="documents"` — 12 bundled UNU-line images; never copy `NotFound.png` / `Done.png` into `public/` |
| Waiting screen (SSO callback, role switch, big import) | `await useLoader().wrap(fn, { title })` — `LoaderProvider` in app.vue; inline `Loader` (`variant="logo"` or `"illustration"`) |
| Detail page banner | `HeaderDetail` |
| Dashboard numbers | `StatCard` (`loading`, `href`) |
| Password with show/hide, strength bar, rule checklist | `PasswordInput` (`show-strength`, `show-hints`, `rules`) |
| Star / heart rating | `Rating` (v-model, `max`, `readonly`, `clearable`) |
| Activity log / status history | `Timeline` (`items: { title, description?, date?, time?, icon?, user?, tone? }[]`) |
| Nested tree (units, folders, menus) with select / checkboxes | `TreeView` (`items: { id, label, children? }[]`, v-model id(s), v-model `expanded`, `checkable`) |
| Editable list of strings (categories, requirements) | `ListEditor` (v-model `string[]`, `numbered`, `max`) |
| Full-page content editor (write post, edit section with live preview) | `EditorLayout` (`title`, `back-href`, `status`, slots `actions`, `aside`, `preview`, `title-extra`) |
| Toast | `toast.success('Tersimpan')` |
| Inline notice | `Alert` (`variant`, `appearance: 'soft' \| 'solid' \| 'outline'`, `shape="pill"`, `dismissible`, slot `actions`) |
| Tabs styles | `TabsList variant="segment" \| "underline" \| "pills" \| "pills-gray" \| "text"`, `fill`; `TabsTrigger :count`; `Tabs orientation="vertical"` |
| Import from Excel | `ImportDialog` (`template-href`, `notes`, `loading`, `progress`, `error`, `@upload`) → review in `DataTable` with `row-class` |
| Before / after (audit log detail) | `ChangeDiff` (`changes: { field, before, after }[]`) |
| Landing page (neutral product/app) | `LandingNavbar`, `HeroSection`, `LogoCloud`, `FeatureGrid`, `StatsSection`, `TestimonialSection`, `PricingSection`, `FaqSection`, `CtaSection`, `ContactSection`, `LandingFooter` |
| Settings page (section list + cards with switches) | `SettingsLayout` (`sections`, v-model active id), `SettingsSection` (`title`, slot `footer`), `SettingsRow` (`title`, `description`, `for`) + `Switch icons` |
| Profile page (student / lecturer / user) | `ProfileHeader` (`name`, `subtitle`, `avatar`, `cover`, `badges: { label, variant? }[]`, `meta: { label, icon?, href? }[]`, slot `actions`, default slot for tabs), `ProfileDetails` (`title`, `fields: { label, value?, wide? }[]`, `columns`, slot `actions`) |
| Notifications (navbar bell + inbox page) | `NotificationBell` (`items`, `@select`, `@mark-all-read`, slot `footer`) in AppShell `navbar-actions`; `NotificationList` for a full page (`items: { id, title, description?, time, read?, icon?, tone? }[]`) |
| Weekly class schedule / timetable | `WeeklySchedule` (`events: { id, day, start: 'HH:MM', end, title, subtitle?, room?, tone? }[]`, `days`, `start-hour`, `end-hour`, `@select`); agenda list on mobile |
| Onboarding / "complete your data" checklist | `OnboardingChecklist` (`steps: { id, title, description?, done?, action? }[]`, `title`, `dismissible`, `@action`, `@dismiss`) |
| Confirmation with icon | `useConfirm()({ title, description, variant: 'default' \| 'warning' \| 'destructive', icon?, illustration? })` |
| Detail/status banner | `HeaderDetail` (`title`, `subtitle`, `fields: { label, value?, icon? }[]`, slots `actions`, `field-<i>`) |
| Campus / public UNU site (PMB, web-unu, ortu-asuh style) | `CampusNavbar` (transparent → white on scroll), `CampusHero` (photo + dark overlay + gold pill badge), `CampusSection` (`tone`: light, muted, cream, dark, landing), `FeatureTiles`, `ChecklistMedia`, `ProgramCards` (scholarships, admission paths), `QuoteCarousel`, `GalleryCarousel`, `CampusFooter`, `StickyCta`, `WhatsAppFab`. Brand colors: `bg-ink`, `bg-landing`, `text-gold`, `bg-gold-dark` / Button `variant="gold"`, `bg-cream`, `border-straw`, `font-display` (Philosopher, load it yourself) |
| 403 / 404 / 500 | `ErrorPage :code` |

## Design rules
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

## Project conventions (CMS starter)
Two halves: a **public site** (`/`, `/berita/:slug`, layout `public`) and an **admin** (`/admin/**`, layout `dashboard`, login required). Their pages are in `app/pages` (layouts in `app/layouts`); the logic of both is in `layers/posts`. Full walkthrough: https://iiibnuadam.github.io/unuy-ui/guide/starters

```
app/                 theme (assets/css), menu (app.config.ts), app.vue, error.vue,
                     layouts/ and EVERY page: pages/<route>.vue (all routes in one folder)
layers/base/         foundation: services/api.ts, stores/useAuthStore.ts, auth middleware,
                     vue-query plugin, mock API route
layers/<feature>/    the logic of one module, depends only on base (no pages/, no layouts/):
  components/  composables/  services/  schemas/  types/  utils/  mocks/  __tests__/
```
Every folder in `layers/` loads automatically (no `extends`). Base never imports a feature. Pages stay thin: they call the feature's composables and render UNUY UI components.

**Data flow:** page → composable (`useXList`, `useX`, `useXMutation`, TanStack Query) → service (`xService.list/get/create/update/remove`) → `api()` from `#layers/base/services/api`.
- Pages never call `api()` or write URLs. Services are plain objects; only composables call them.
- Query keys start with the feature (`['posts', 'list', params]`); mutations invalidate `['posts']`.
- Lists: `useXList(() => ({ page: page.value, q: q.value }))` returns `{ data, isFetching, error, refetch }` → `DataTable :loading="isFetching" :error="error?.message" @retry="refetch()"`.
- Queries run in the browser. A page that must be in the server HTML (public, SEO) does `const { data, suspense } = useX(...); await suspense()`.
- **Zod schema** in `schemas/<x>.schema.ts` is the API contract (`xPayloadSchema`, `XPayload`); entity types in `types/<x>.type.ts`. Import them explicitly (`import type { Post } from '#layers/posts/types/post.type'`).
- `composables/` and `utils/` are auto-imported; `services/`, `schemas/`, `types/`, `stores/` are imported by path.
- Components in `layers/<feature>/components/` keep their file name: `PostEditor.vue` → `<PostEditor>`. Prefix them with the feature.
- **Mock API:** MSW handlers in `layers/<feature>/mocks/handlers.ts`, served by Nuxt at `/api/**` (`layers/base/server/api/[...].ts`) during dev, SSR and tests. Real backend: `NUXT_PUBLIC_API_BASE=https://…` and `NUXT_MOCK=false`; keep the handlers for tests.
- **Tests:** `pnpm test` (Vitest, `layers/**/__tests__/*.test.ts`). Test schemas and services; services run against the same MSW handlers.
- **Auth:** `useAuthStore()` (Pinia, cookie token). `middleware/auth.global.ts` protects every page; public pages set `definePageMeta({ public: true })`. A 401 logs out.
- **Sidebar menu** in `app/app.config.ts`.
- In `h()` (table cells) import components from the package: `import { Badge } from '@unuy/vue/badge'`. `<UiBadge>` only works in templates.
- Use `NuxtLink` for internal links; pass it to blocks via `:link="NuxtLink"` (from `#components`).
- SSR-safe: no `window`/`document` at module scope.
- **Public vs admin data:** admin composables (`usePostList`, `usePost`) hit `/posts` (all statuses); public ones (`usePublishedPostList`, `usePublishedPost`) hit `/public/posts` (published only). Public pages use only the public ones so drafts never leak.
- **Editor:** `layers/posts/components/PostEditor.vue` (`<PostEditor :post>`), a full-page `EditorLayout`; pages using it set `definePageMeta({ layout: false })`. Draft → "Simpan Draf", publish → confirm → "Terbitkan".
- **Rich text is HTML.** The mock sanitizes it on save (`cleanHtml` in `layers/posts/mocks/data.ts`, sanitize-html). Your backend must do the same; the public page renders it with `v-html`.
- **SEO:** public pages `await suspense()` and call `useSeoMeta` (title, description, og:image from the cover).
- **New content type** (e.g. Agenda): copy `layers/posts` → `layers/agenda` and the pages it needs (`app/pages/admin/posts` → `app/pages/admin/agenda`), rename, add a nav item.
