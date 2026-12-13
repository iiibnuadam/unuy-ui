<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Menubar

A desktop-app style menu bar.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@unuy/vue/menubar'
```

Components: `UiMenubar`, `UiMenubarCheckboxItem`, `UiMenubarContent`, `UiMenubarGroup`, `UiMenubarItem`, `UiMenubarLabel`, `UiMenubarMenu`, `UiMenubarRadioGroup`, `UiMenubarRadioItem`, `UiMenubarSeparator`, `UiMenubarShortcut`, `UiMenubarSub`, `UiMenubarSubContent`, `UiMenubarSubTrigger`, `UiMenubarTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Menubar](https://www.shadcn-vue.com/docs/components/menubar); styles already use the UNU tokens.
