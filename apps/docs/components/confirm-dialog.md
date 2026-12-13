# Confirm Dialog

Promise-based confirmation. Mount the provider once in `app.vue`, then call it from anywhere.

<script setup>
import { useConfirm, toast } from '@unuy/vue'
const confirm = useConfirm()
async function remove() {
  if (await confirm({ title: 'Hapus mahasiswa?', description: 'Data yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', variant: 'destructive' }))
    toast.success('Terhapus')
}
async function signOut() {
  if (await confirm({ title: 'Keluar dari aplikasi?', description: 'Perubahan yang belum disimpan akan hilang.', confirmText: 'Keluar', variant: 'warning' }))
    toast('Anda telah keluar')
}
async function saved() {
  await confirm({ title: 'Data tersimpan', description: 'Perubahan sudah disimpan.', confirmText: 'Oke', illustration: 'success' })
}
async function ask() {
  await confirm({ title: 'Kirim pengajuan?', description: 'Pengajuan akan diteruskan ke BAAK.', confirmText: 'Kirim' })
}
</script>

<Demo center>
  <UiButton variant="outline" @click="ask">Default</UiButton>
  <UiButton variant="outline" @click="signOut">Warning</UiButton>
  <UiButton variant="destructive" @click="remove">Hapus</UiButton>
  <UiButton variant="outline" @click="saved">Ilustrasi</UiButton>
  <UiConfirmDialogProvider />
  <UiToaster />
</Demo>

```vue
<!-- app.vue -->
<UiConfirmDialogProvider />
```

```ts
const confirm = useConfirm()

async function remove(row: Student) {
  const ok = await confirm({
    title: 'Hapus mahasiswa?',
    description: 'Data yang dihapus tidak bisa dikembalikan.',
    confirmText: 'Hapus',
    variant: 'destructive',
  })
  if (!ok) return
  await api.delete(row.id)
  toast.success('Terhapus')
}
```

| Option | Default |
|---|---|
| `title` | — |
| `description` | — |
| `confirmText` / `cancelText` | `'Ya, lanjutkan'` / `'Batal'` |
| `variant` | `'default' \| 'warning' \| 'destructive'` — icon in a circle (Preline style); `destructive` also makes the confirm button red |
| `icon` | `Component` — replaces the variant icon, e.g. `FileText` for "Save draft?" |
| `illustration` | an [illustration](/components/illustration) name in place of the icon, e.g. `'success'` after saving, `'error'` on failure |
