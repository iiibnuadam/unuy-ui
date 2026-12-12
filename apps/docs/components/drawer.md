<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Drawer

Panel dari bawah layar (vaul-vue), nyaman untuk mobile.

<Demo center>
<UiDrawer>
  <UiDrawerTrigger as-child><UiButton variant="outline">Filter</UiButton></UiDrawerTrigger>
  <UiDrawerContent>
    <div class="mx-auto w-full max-w-sm">
      <UiDrawerHeader>
        <UiDrawerTitle>Filter data</UiDrawerTitle>
        <UiDrawerDescription>Pilih angkatan dan status.</UiDrawerDescription>
      </UiDrawerHeader>
      <UiDrawerFooter>
        <UiButton>Terapkan</UiButton>
        <UiDrawerClose as-child><UiButton variant="outline">Batal</UiButton></UiDrawerClose>
      </UiDrawerFooter>
    </div>
  </UiDrawerContent>
</UiDrawer>
</Demo>

```vue
<UiDrawer>
  <UiDrawerTrigger as-child><UiButton variant="outline">Filter</UiButton></UiDrawerTrigger>
  <UiDrawerContent>
    <div class="mx-auto w-full max-w-sm">
      <UiDrawerHeader>
        <UiDrawerTitle>Filter data</UiDrawerTitle>
        <UiDrawerDescription>Pilih angkatan dan status.</UiDrawerDescription>
      </UiDrawerHeader>
      <UiDrawerFooter>
        <UiButton>Terapkan</UiButton>
        <UiDrawerClose as-child><UiButton variant="outline">Batal</UiButton></UiDrawerClose>
      </UiDrawerFooter>
    </div>
  </UiDrawerContent>
</UiDrawer>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@unuy/vue/drawer'
```

Komponen: `UiDrawer`, `UiDrawerClose`, `UiDrawerContent`, `UiDrawerDescription`, `UiDrawerFooter`, `UiDrawerHeader`, `UiDrawerOverlay`, `UiDrawerTitle`, `UiDrawerTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Drawer](https://www.shadcn-vue.com/docs/components/drawer); style sudah memakai token UNU.
