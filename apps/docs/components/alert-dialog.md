<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Alert Dialog

Dialog konfirmasi yang wajib dijawab. Untuk konfirmasi hapus yang dipanggil dari kode, pakai [`useConfirm`](./confirm-dialog).

<Demo center>
<UiAlertDialog>
  <UiAlertDialogTrigger as-child><UiButton variant="destructive">Hapus data</UiButton></UiAlertDialogTrigger>
  <UiAlertDialogContent>
    <UiAlertDialogHeader>
      <UiAlertDialogTitle>Hapus mahasiswa ini?</UiAlertDialogTitle>
      <UiAlertDialogDescription>Data yang dihapus tidak bisa dikembalikan.</UiAlertDialogDescription>
    </UiAlertDialogHeader>
    <UiAlertDialogFooter>
      <UiAlertDialogCancel>Batal</UiAlertDialogCancel>
      <UiAlertDialogAction>Hapus</UiAlertDialogAction>
    </UiAlertDialogFooter>
  </UiAlertDialogContent>
</UiAlertDialog>
</Demo>

```vue
<UiAlertDialog>
  <UiAlertDialogTrigger as-child><UiButton variant="destructive">Hapus data</UiButton></UiAlertDialogTrigger>
  <UiAlertDialogContent>
    <UiAlertDialogHeader>
      <UiAlertDialogTitle>Hapus mahasiswa ini?</UiAlertDialogTitle>
      <UiAlertDialogDescription>Data yang dihapus tidak bisa dikembalikan.</UiAlertDialogDescription>
    </UiAlertDialogHeader>
    <UiAlertDialogFooter>
      <UiAlertDialogCancel>Batal</UiAlertDialogCancel>
      <UiAlertDialogAction>Hapus</UiAlertDialogAction>
    </UiAlertDialogFooter>
  </UiAlertDialogContent>
</UiAlertDialog>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@unuy/vue/alert-dialog'
```

Komponen: `UiAlertDialog`, `UiAlertDialogAction`, `UiAlertDialogCancel`, `UiAlertDialogContent`, `UiAlertDialogDescription`, `UiAlertDialogFooter`, `UiAlertDialogHeader`, `UiAlertDialogTitle`, `UiAlertDialogTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Alert Dialog](https://www.shadcn-vue.com/docs/components/alert-dialog); style sudah memakai token UNU.
