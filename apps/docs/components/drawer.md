<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Drawer

A panel that slides up from the bottom of the screen (vaul-vue), comfortable on mobile.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@unuy/vue/drawer'
```

Components: `UiDrawer`, `UiDrawerClose`, `UiDrawerContent`, `UiDrawerDescription`, `UiDrawerFooter`, `UiDrawerHeader`, `UiDrawerOverlay`, `UiDrawerTitle`, `UiDrawerTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Drawer](https://www.shadcn-vue.com/docs/components/drawer); styles already use the UNU tokens.
