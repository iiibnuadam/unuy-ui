# Migrate from unu-design-system (Nuxt layer)

Older projects (e.g. oba-fe) use:

```ts
extends: [['gitlab:transformasidigitalunuy/unu-design-system', { install: false, auth: process.env.GITLAB_PERSONAL_ACCESS_TOKEN }]]
```

## Steps

1. **Pin the old version first** so it stops changing under you: add a tag/branch to the layer URL (`…/unu-design-system#v1`).
2. Install the new package and remove the layer `extends`:
   ```bash
   pnpm add @unuy/vue @lucide/vue
   ```
   ```ts
   export default defineNuxtConfig({
     modules: ['@unuy/vue/nuxt'],   // same Ui prefix
   })
   ```
3. CSS: replace the layer's tailwind.css import with
   ```css
   @import "tailwindcss";
   @import "@unuy/vue/style.css";
   ```
4. Remove the `components: [{ path: 'node_modules/.c12/…', prefix: 'Ui' }]` config; the module registers everything.
5. Update the usages that changed (table below). Find them with `grep -rn "variant=\"unu\"\|isLoading\|lucide-vue-next" app components pages`.

## API changes

| Old | New |
|---|---|
| `<UiButton variant="unu">` | `<UiButton>` (primary is already UNU green) |
| `<UiBadge variant="unu">` | `<UiBadge>` or `variant="success"` |
| `<UiButton :is-loading="x">` | `<UiButton :loading="x">` |
| `lucide-vue-next` | `@lucide/vue` (same icon names) |
| `bg-unu-700`, `text-unu-600` | `bg-primary`, `text-primary` (the `unu-*` scale is still there for special cases) |
| `<UiDialog title subtitle>` (custom props) | `<UiDialog>` + `<UiDialogContent>` + `<UiDialogHeader>` (shadcn-vue API) |
| `<UiTooltip text="…">` (custom props) | `<UiTooltip>` + `<UiTooltipTrigger>` + `<UiTooltipContent>` |
| `<UiCalendarMonthYearPicker>` | `<UiCalendar layout="month-and-year">` or `<UiDatePicker>` |
| `<UiSonner>` | `<UiToaster>`; `import { toast } from 'vue-sonner'` (or the auto-imported `toast`) |
| `<UiLoadingContent>`, `TableWrapper`/`TableContent`/`TableSkeleton`/`PaginationWrapper`/`TotalDataResult` (local components) | `<UiDataTable>` |
| `BaseNotFound` / `BaseSearchNotFound` | `<UiEmptyState variant="empty">` / `variant="search"` |
| `ActionTable` | `<UiRowActions>` |
| local `HeaderDetail` | `<UiHeaderDetail>` |
| `AppDialogProvider` / `ConfirmModals` | `<UiConfirmDialogProvider>` + `useConfirm()` |
| local `DatePicker` | `<UiDatePicker>` |
| `CustomFile`, `FileUploadDropzone` | `<UiFileUpload>` |
| local `ChatWidget` | `<UiChatWidget>` |

## siakad-fe (copied shadcn-vue components)

1. Install the package + module as above.
2. For `import { Button } from '@/components/ui/button'`: drop the import and use `<UiButton>` (or `import { Button } from '@unuy/vue/button'` if you don't want auto-import).
3. Delete `app/components/ui/` once every import is replaced.
4. Replace `docs/unu-design-system.md` with the starter's `AGENTS.md`.
