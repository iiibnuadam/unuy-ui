# Migrasi dari unu-design-system (Nuxt layer)

Project lama (mis. oba-fe) memakai:

```ts
extends: [['gitlab:transformasidigitalunuy/unu-design-system', { install: false, auth: process.env.GITLAB_PERSONAL_ACCESS_TOKEN }]]
```

## Langkah

1. **Kunci versi lama dulu** supaya tidak ikut berubah: tambahkan tag/branch di URL layer (`…/unu-design-system#v1`).
2. Install paket baru dan hapus `extends` layer:
   ```bash
   pnpm add @unuy/vue @lucide/vue
   ```
   ```ts
   export default defineNuxtConfig({
     modules: ['@unuy/vue/nuxt'],   // prefix Ui tetap sama
   })
   ```
3. CSS: ganti import tailwind.css layer dengan
   ```css
   @import "tailwindcss";
   @import "@unuy/vue/style.css";
   ```
4. Hapus konfigurasi `components: [{ path: 'node_modules/.c12/…', prefix: 'Ui' }]` — module sudah mendaftarkan semuanya.
5. Ganti pemakaian yang berubah (tabel di bawah). Cari dengan `grep -rn "variant=\"unu\"\|isLoading\|lucide-vue-next" app components pages`.

## Perubahan API

| Lama | Baru |
|---|---|
| `<UiButton variant="unu">` | `<UiButton>` (primary sudah hijau UNU) |
| `<UiBadge variant="unu">` | `<UiBadge>` atau `variant="success"` |
| `<UiButton :is-loading="x">` | `<UiButton :loading="x">` |
| `lucide-vue-next` | `@lucide/vue` (nama ikon sama) |
| `bg-unu-700`, `text-unu-600` | `bg-primary`, `text-primary` (skala `unu-*` tetap ada untuk kebutuhan khusus) |
| `<UiDialog title subtitle>` (props custom) | `<UiDialog>` + `<UiDialogContent>` + `<UiDialogHeader>` (API shadcn-vue) |
| `<UiTooltip text="…">` (props custom) | `<UiTooltip>` + `<UiTooltipTrigger>` + `<UiTooltipContent>` |
| `<UiCalendarMonthYearPicker>` | `<UiCalendar layout="month-and-year">` atau `<UiDatePicker>` |
| `<UiSonner>` | `<UiToaster>`; `import { toast } from 'vue-sonner'` (atau auto-import `toast`) |
| `<UiLoadingContent>`, `TableWrapper`/`TableContent`/`TableSkeleton`/`PaginationWrapper`/`TotalDataResult` (komponen lokal) | `<UiDataTable>` |
| `BaseNotFound` / `BaseSearchNotFound` | `<UiEmptyState variant="empty">` / `variant="search"` |
| `ActionTable` | `<UiRowActions>` |
| `HeaderDetail` lokal | `<UiHeaderDetail>` |
| `AppDialogProvider` / `ConfirmModals` | `<UiConfirmDialogProvider>` + `useConfirm()` |
| `DatePicker` lokal | `<UiDatePicker>` |
| `CustomFile`, `FileUploadDropzone` | `<UiFileUpload>` |
| `ChatWidget` lokal | `<UiChatWidget>` |

## siakad-fe (komponen hasil copy shadcn-vue)

1. Install paket + module seperti di atas.
2. Ganti `import { Button } from '@/components/ui/button'` → hapus import, pakai `<UiButton>` (atau `import { Button } from '@unuy/vue/button'` kalau tidak mau auto-import).
3. Hapus `app/components/ui/` setelah semua import diganti.
4. Ganti `docs/unu-design-system.md` dengan `AGENTS.md` dari starter.
