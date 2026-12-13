# Recipes

Paths below are for `nuxt-starter`. In `vue-starter` the same pieces live in `src/types`, `src/api/<x>.ts`, `src/pages/<x>/`, `src/router.ts`, `src/nav.ts`, and pages fetch with `useAsync(fn, [filters])` instead of `useAsyncData`.

## CRUD module (list + add/edit + delete + detail)

Copy the Mahasiswa example and rename. Five pieces:

1. **Types + schema** in `shared/types/<x>.ts` and `shared/utils/<x>.ts` (zod schema used by the form and the server).
2. **API composable** `app/composables/use<X>Api.ts`: one function per endpoint through `useApi()` (`list/get/create/update/remove`). List returns `{ data, total }`.
3. **List page** `app/pages/dashboard/<x>/index.vue`:
   ```ts
   definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Dosen' }] })
   const page = ref(1); const q = ref('')
   watch(q, () => (page.value = 1))
   const { data, pending, error, refresh } = await useAsyncData('lecturers', () => api.list({ page: page.value, q: q.value }), { watch: [page, q] })
   ```
   Template order: `UiPageHeader` (+ `<Plus /> Tambah` in `#actions`) → filters + `UiSearchInput :debounce="300"` → `UiDataTable manual v-model:page :total :loading :error :search-active @retry @row-click` → form dialog.
   Row menu: `RowActions` with `{ label, icon, onSelect, variant: 'destructive' }`. Delete: `await useConfirm()({ title, variant: 'destructive' })` → `api.remove` → `toast.success` → `refresh()`.
4. **Form dialog** `app/components/<x>/FormDialog.vue` (used as `<XFormDialog>`): `UiDialog` + `UiDynamicForm :fields :schema :initial-values :columns="2"`, emits `saved`.
5. **Detail page** `app/pages/dashboard/<x>/[id].vue`: `UiHeaderDetail` (fields, back, `#actions`) + `UiTabs` (`TabsList variant="underline"`) + `UiTimeline` for history.
6. **Menu** item in `app/app.config.ts`.

## Dashboard page

`UiStatCard` grid (`grid gap-4 sm:grid-cols-2 lg:grid-cols-4`, pass `loading`, `href`) + `UiCard` with `UiCardAction` "Lihat semua" + `UiDataTable hide-footer`.

## Settings page

`UiSettingsLayout v-model="active" :sections` → `UiSettingsSection title` (slot `footer` for the save button) → `UiSettingsRow title description for` with `UiInput` / `UiSwitch icons`.

## Landing page (`nuxt-landing`)

- Copy lives in `app/data/*.ts`; pages only stack blocks. Add a section = add a block with an `id` and a navbar link `#id`.
- Product / app page blocks: `LandingNavbar`, `HeroSection`, `LogoCloud`, `StatsSection`, `FeatureGrid`, `TestimonialSection`, `PricingSection`, `FaqSection`, `CtaSection`, `ContactSection`, `LandingFooter`.
- Campus / PMB blocks: `CampusNavbar`, `CampusHero`, `CampusSection` (`tone`: light, muted, cream, dark, landing) wrapping `FeatureTiles`, `ChecklistMedia`, `ProgramCards`, `GalleryCarousel`, `QuoteCarousel`; then `CampusFooter`, `StickyCta`, `WhatsAppFab`.
- Every page: `useSeoMeta({ title, description })`. Images go in `public/`.

## CMS content type (`nuxt-cms`)

To add e.g. "Agenda" next to "Berita": copy `shared/types/post.ts` + `shared/utils/post.ts`, `usePostApi`, `pages/admin/posts/*`, `components/posts/Editor.vue`, and the public pages; add an admin nav item.
- Editor pages use `definePageMeta({ layout: false })` and `UiEditorLayout` (`#actions`, `#aside` for metadata, or `#preview`).
- Rich text is HTML: sanitize on the server before storing (the mock uses sanitize-html). Public pages read only published items from the public endpoints.

## Auth

Admin starters keep the session in `useAuth()` (Nuxt: cookies; Vue: localStorage). Protect pages in the global middleware / router guard; public pages opt out (`definePageMeta({ public: true })` in nuxt-starter, anything outside `/admin` in nuxt-cms, `meta.public` in vue-starter). Swap the mock `POST /api/auth/login` for the real SSO endpoint and keep the `{ token, user }` shape.

## Switching from mock to a real backend

Set `NUXT_PUBLIC_API_BASE` (Nuxt) or `VITE_API_BASE` (Vue), delete the mock (`server/` or `src/api/mock.ts`), and adapt only the `use<X>Api` / `src/api/<x>.ts` functions if response shapes differ. Pages stay unchanged.
