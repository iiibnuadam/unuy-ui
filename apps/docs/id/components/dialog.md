<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Dialog

Modal untuk form singkat atau detail. Isi panjang otomatis bisa di-scroll (`max-h-[90dvh]`).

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

Form yang panjang lebih nyaman di [`Sheet`](./sheet). Di mobile, [`Drawer`](./drawer).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@unuy/vue/dialog'
```

Komponen: `UiDialog`, `UiDialogClose`, `UiDialogContent`, `UiDialogDescription`, `UiDialogFooter`, `UiDialogHeader`, `UiDialogOverlay`, `UiDialogScrollContent`, `UiDialogTitle`, `UiDialogTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Dialog](https://www.shadcn-vue.com/docs/components/dialog); style sudah memakai token UNU.
