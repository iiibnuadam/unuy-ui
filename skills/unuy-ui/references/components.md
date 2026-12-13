# UNUY UI components: what to use

<!-- Copied from templates/nuxt-starter/AGENTS.md. Keep in sync. -->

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
| Single choice / dropdown | `Select` (short list), `Combobox` (long list, searchable). Never a raw `<select>` or `NativeSelect`: its option list ignores the tokens |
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


Full props and examples: the `unuy-ui` skill (`npx skills add iiibnuadam/unuy-ui`, files in `references/api/`) or https://iiibnuadam.github.io/unuy-ui
