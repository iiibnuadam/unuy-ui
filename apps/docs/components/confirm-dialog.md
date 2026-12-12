# Confirm Dialog

Konfirmasi berbasis Promise. Pasang provider sekali di `app.vue`, lalu panggil dari mana saja.

<script setup>
import { useConfirm, toast } from '@unuy/vue'
const confirm = useConfirm()
async function remove() {
  if (await confirm({ title: 'Hapus mahasiswa?', description: 'Data yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', variant: 'destructive' }))
    toast.success('Terhapus')
}
</script>

<Demo center>
  <UiButton variant="destructive" @click="remove">Hapus</UiButton>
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

| Opsi | Default |
|---|---|
| `title` | — |
| `description` | — |
| `confirmText` / `cancelText` | `'Ya, lanjutkan'` / `'Batal'` |
| `variant` | `'default' \| 'destructive'` |
