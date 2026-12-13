<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Alert Dialog

A confirmation dialog that must be answered. For a delete confirmation called from code, use [`useConfirm`](./confirm-dialog).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@unuy/vue/alert-dialog'
```

Components: `UiAlertDialog`, `UiAlertDialogAction`, `UiAlertDialogCancel`, `UiAlertDialogContent`, `UiAlertDialogDescription`, `UiAlertDialogFooter`, `UiAlertDialogHeader`, `UiAlertDialogTitle`, `UiAlertDialogTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Alert Dialog](https://www.shadcn-vue.com/docs/components/alert-dialog); styles already use the UNU tokens.
