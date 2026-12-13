<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Dialog

A modal for short forms or details. Long content scrolls on its own (`max-h-[90dvh]`).

<Demo center>
<UiDialog>
  <UiDialogTrigger as-child><UiButton>Ubah profil</UiButton></UiDialogTrigger>
  <UiDialogContent class="sm:max-w-md">
    <UiDialogHeader>
      <UiDialogTitle>Ubah profil</UiDialogTitle>
      <UiDialogDescription>Perubahan disimpan setelah klik Simpan.</UiDialogDescription>
    </UiDialogHeader>
    <div class="grid gap-2"><UiLabel for="nama">Nama</UiLabel><UiInput id="nama" model-value="Ahmad Fauzi" /></div>
    <UiDialogFooter>
      <UiDialogClose as-child><UiButton variant="outline">Batal</UiButton></UiDialogClose>
      <UiButton>Simpan</UiButton>
    </UiDialogFooter>
  </UiDialogContent>
</UiDialog>
</Demo>

```vue
<UiDialog>
  <UiDialogTrigger as-child><UiButton>Ubah profil</UiButton></UiDialogTrigger>
  <UiDialogContent class="sm:max-w-md">
    <UiDialogHeader>
      <UiDialogTitle>Ubah profil</UiDialogTitle>
      <UiDialogDescription>Perubahan disimpan setelah klik Simpan.</UiDialogDescription>
    </UiDialogHeader>
    <div class="grid gap-2"><UiLabel for="nama">Nama</UiLabel><UiInput id="nama" model-value="Ahmad Fauzi" /></div>
    <UiDialogFooter>
      <UiDialogClose as-child><UiButton variant="outline">Batal</UiButton></UiDialogClose>
      <UiButton>Simpan</UiButton>
    </UiDialogFooter>
  </UiDialogContent>
</UiDialog>
```

Long forms fit better in a [`Sheet`](./sheet). On mobile, a [`Drawer`](./drawer).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@unuy/vue/dialog'
```

Components: `UiDialog`, `UiDialogClose`, `UiDialogContent`, `UiDialogDescription`, `UiDialogFooter`, `UiDialogHeader`, `UiDialogOverlay`, `UiDialogScrollContent`, `UiDialogTitle`, `UiDialogTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Dialog](https://www.shadcn-vue.com/docs/components/dialog); styles already use the UNU tokens.
