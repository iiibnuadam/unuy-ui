<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sheet

Panel samping. Standar untuk form tambah/ubah data yang panjang.

<Demo center>
<UiSheet>
  <UiSheetTrigger as-child><UiButton>Tambah mahasiswa</UiButton></UiSheetTrigger>
  <UiSheetContent class="sm:max-w-md">
    <UiSheetHeader>
      <UiSheetTitle>Tambah mahasiswa</UiSheetTitle>
      <UiSheetDescription>Lengkapi data lalu simpan.</UiSheetDescription>
    </UiSheetHeader>
    <div class="grid gap-4 px-4"><div class="grid gap-2"><UiLabel for="s-nim">NIM</UiLabel><UiInput id="s-nim" /></div></div>
    <UiSheetFooter><UiButton>Simpan</UiButton><UiSheetClose as-child><UiButton variant="outline">Batal</UiButton></UiSheetClose></UiSheetFooter>
  </UiSheetContent>
</UiSheet>
</Demo>

```vue
<UiSheet>
  <UiSheetTrigger as-child><UiButton>Tambah mahasiswa</UiButton></UiSheetTrigger>
  <UiSheetContent class="sm:max-w-md">
    <UiSheetHeader>
      <UiSheetTitle>Tambah mahasiswa</UiSheetTitle>
      <UiSheetDescription>Lengkapi data lalu simpan.</UiSheetDescription>
    </UiSheetHeader>
    <div class="grid gap-4 px-4"><div class="grid gap-2"><UiLabel for="s-nim">NIM</UiLabel><UiInput id="s-nim" /></div></div>
    <UiSheetFooter><UiButton>Simpan</UiButton><UiSheetClose as-child><UiButton variant="outline">Batal</UiButton></UiSheetClose></UiSheetFooter>
  </UiSheetContent>
</UiSheet>
```

`side`: `right` (default), `left`, `top`, `bottom`.

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@unuy/vue/sheet'
```

Komponen: `UiSheet`, `UiSheetClose`, `UiSheetContent`, `UiSheetDescription`, `UiSheetFooter`, `UiSheetHeader`, `UiSheetTitle`, `UiSheetTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Sheet](https://www.shadcn-vue.com/docs/components/sheet); style sudah memakai token UNU.
