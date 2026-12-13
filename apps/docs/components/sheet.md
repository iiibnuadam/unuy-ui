<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sheet

A side panel. The standard for long add/edit forms.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@unuy/vue/sheet'
```

Components: `UiSheet`, `UiSheetClose`, `UiSheetContent`, `UiSheetDescription`, `UiSheetFooter`, `UiSheetHeader`, `UiSheetTitle`, `UiSheetTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Sheet](https://www.shadcn-vue.com/docs/components/sheet); styles already use the UNU tokens.
