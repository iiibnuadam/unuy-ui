# Recipes

Paths below are for `nuxt-starter` and `nuxt-cms` (Nuxt layers, like SIAKAD: every page in `app/pages`, the logic of each module in its own folder in `layers/`, depending only on `layers/base`). In `vue-starter` the same pieces live in `src/types`, `src/api/<x>.ts`, `src/pages/<x>/`, `src/router.ts`, `src/nav.ts`, and pages fetch with `useAsync(fn, [filters])`.

## CRUD module (list + add/edit + delete + detail)

Copy `layers/students` to `layers/<x>` and `app/pages/dashboard/students` to `app/pages/dashboard/<x>`, then rename. Data flow: page → composable (TanStack Query) → service → `api()` from `#layers/base/services/api`.

1. **Schema + types**: `schemas/<x>.schema.ts` (zod `xPayloadSchema`, the API contract, also used by the form) and `types/<x>.type.ts` (`X extends XPayload`, `XListParams`). Import by path.
2. **Service** `services/<x>.service.ts`: plain object, one function per endpoint (`list/get/create/update/remove`). List returns `{ data, total }`. Only composables call it.
3. **Composables** (auto-imported): `useXList(params)` / `useX(id)` with `useQuery` + `queryOptions` (key `['<x>', 'list', params]`, `placeholderData: keepPreviousData` for lists), `useXMutation()` returning `{ create, update, remove }` that invalidate `['<x>']`.
4. **List page** `app/pages/dashboard/<x>/index.vue`:
   ```ts
   definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Dosen' }] })
   const page = ref(1); const q = ref('')
   watch(q, () => (page.value = 1))
   const { data, isFetching, error, refetch } = useLecturerList(() => ({ page: page.value, q: q.value }))
   const { remove } = useLecturerMutation()
   ```
   Template order: `UiPageHeader` (+ `<Plus /> Tambah` in `#actions`) → filters + `UiSearchInput :debounce="300"` → `UiDataTable manual v-model:page :total :loading="isFetching" :error="error?.message" :search-active @retry="refetch()" @row-click` → form dialog.
   Row menu: `RowActions` with `{ label, icon, onSelect, variant: 'destructive' }`. Delete: `await useConfirm()({ title, variant: 'destructive' })` → `await remove.mutateAsync(id)` → `toast.success` (the list refetches itself).
5. **Form dialog** `components/<X>FormDialog.vue` (prefix with the module): `UiDialog` + `UiDynamicForm :fields :schema :initial-values :columns="2"`, submit `xPayloadSchema.parse(values)` → `create/update.mutateAsync`.
6. **Detail page** `app/pages/dashboard/<x>/[id].vue`: `const { data, isPending, error } = useX(id)` → skeleton / `UiEmptyState` / `UiHeaderDetail` + `UiTabs` (`TabsList variant="underline"`) + `UiTimeline`.
7. **Mock + tests**: `mocks/handlers.ts` (MSW `http.get(\`${API}/<x>\`)`, picked up automatically), `__tests__/<x>.schema.test.ts` and `<x>.service.test.ts` (`pnpm test`).
8. **Menu** item in `app/app.config.ts`.

Public pages that must be in the server HTML (SEO): `const { data, suspense } = useX(...); await suspense()`.

## Dashboard page

`UiStatCard` grid (`grid gap-4 sm:grid-cols-2 lg:grid-cols-4`, pass `loading`, `href`) + `UiCard` with `UiCardAction` "Lihat semua" + `UiDataTable hide-footer`.

## Settings page

`UiSettingsLayout v-model="active" :sections` → `UiSettingsSection title` (slot `footer` for the save button) → `UiSettingsRow title description for` with `UiInput` / `UiSwitch icons`.

## Landing page (`nuxt-landing`)

- Copy lives in `app/data/*.ts`; pages only stack blocks. Add a section = add a block with an `id` and a navbar link `#id`.
- Product / app page blocks: `LandingNavbar`, `HeroSection`, `LogoCloud`, `StatsSection`, `FeatureGrid`, `TestimonialSection`, `PricingSection`, `FaqSection`, `CtaSection`, `ContactSection`, `LandingFooter`.
- Campus / PMB blocks: `CampusNavbar`, `CampusHero`, `CampusSection` (`tone`: light, muted, cream, dark, landing) wrapping `FeatureTiles`, `ChecklistMedia`, `ProgramCards`, `GalleryCarousel`, `QuoteCarousel`; then `CampusFooter`, `StickyCta`, `WhatsAppFab`.
- Every page: `useSeoMeta({ title, description })`. Images go in `public/`.
- Two languages: scaffold with `create-unuy-ui-app --template nuxt-landing --i18n` (@nuxtjs/i18n, Indonesian at `/`, English at `/en`). If `app/data/en/` exists, mirror every copy change there with the same keys.

## CMS content type (`nuxt-cms`)

To add e.g. "Agenda" next to "Berita": copy `layers/posts` to `layers/agenda` and `app/pages/admin/posts` to `app/pages/admin/agenda`, rename files and the query key, add an admin nav item.
- Editor pages use `definePageMeta({ layout: false })` and `UiEditorLayout` (`#actions`, `#aside` for metadata, or `#preview`).
- Rich text is HTML: sanitize on the server before storing (the mock uses sanitize-html). Public pages read only published items through the public composables (`usePublishedPostList`, `usePublishedPost`) and `await suspense()` so the article is in the HTML.

## Auth

Nuxt starters keep the session in `useAuthStore()` (Pinia, `layers/base/stores`, cookies); vue-starter in `useAuth()` (localStorage). Protect pages in the global middleware / router guard; public pages opt out (`definePageMeta({ public: true })` in the Nuxt starters, `meta.public` in vue-starter). Swap the mock `POST /api/auth/login` for the real SSO endpoint and keep the `{ token, user }` shape.

## Switching from mock to a real backend

Nuxt: set `NUXT_PUBLIC_API_BASE` and `NUXT_MOCK=false`; keep `layers/*/mocks` for the tests. Vue: set `VITE_API_BASE` and delete `src/api/mock.ts`. Adapt only the services (`layers/<x>/services/<x>.service.ts`) or `src/api/<x>.ts` if response shapes differ. Composables and pages stay unchanged.
