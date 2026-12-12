<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Menubar

Bilah menu ala aplikasi desktop.

<Demo>
<UiMenubar>
  <UiMenubarMenu>
    <UiMenubarTrigger>Berkas</UiMenubarTrigger>
    <UiMenubarContent>
      <UiMenubarItem>Baru<UiMenubarShortcut>⌘N</UiMenubarShortcut></UiMenubarItem>
      <UiMenubarItem>Buka</UiMenubarItem>
      <UiMenubarSeparator />
      <UiMenubarItem>Ekspor ke Excel</UiMenubarItem>
    </UiMenubarContent>
  </UiMenubarMenu>
  <UiMenubarMenu>
    <UiMenubarTrigger>Tampilan</UiMenubarTrigger>
    <UiMenubarContent>
      <UiMenubarCheckboxItem :model-value="true">Tampilkan kolom NIM</UiMenubarCheckboxItem>
      <UiMenubarCheckboxItem>Mode ringkas</UiMenubarCheckboxItem>
    </UiMenubarContent>
  </UiMenubarMenu>
</UiMenubar>
</Demo>

```vue
<UiMenubar>
  <UiMenubarMenu>
    <UiMenubarTrigger>Berkas</UiMenubarTrigger>
    <UiMenubarContent>
      <UiMenubarItem>Baru<UiMenubarShortcut>⌘N</UiMenubarShortcut></UiMenubarItem>
      <UiMenubarItem>Buka</UiMenubarItem>
      <UiMenubarSeparator />
      <UiMenubarItem>Ekspor ke Excel</UiMenubarItem>
    </UiMenubarContent>
  </UiMenubarMenu>
  <UiMenubarMenu>
    <UiMenubarTrigger>Tampilan</UiMenubarTrigger>
    <UiMenubarContent>
      <UiMenubarCheckboxItem :model-value="true">Tampilkan kolom NIM</UiMenubarCheckboxItem>
      <UiMenubarCheckboxItem>Mode ringkas</UiMenubarCheckboxItem>
    </UiMenubarContent>
  </UiMenubarMenu>
</UiMenubar>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@unuy/vue/menubar'
```

Komponen: `UiMenubar`, `UiMenubarCheckboxItem`, `UiMenubarContent`, `UiMenubarGroup`, `UiMenubarItem`, `UiMenubarLabel`, `UiMenubarMenu`, `UiMenubarRadioGroup`, `UiMenubarRadioItem`, `UiMenubarSeparator`, `UiMenubarShortcut`, `UiMenubarSub`, `UiMenubarSubContent`, `UiMenubarSubTrigger`, `UiMenubarTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Menubar](https://www.shadcn-vue.com/docs/components/menubar); style sudah memakai token UNU.
