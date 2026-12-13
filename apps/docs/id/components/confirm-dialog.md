# Confirm Dialog

Konfirmasi berbasis Promise. Pasang provider sekali di `app.vue`, lalu panggil dari mana saja.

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

| Opsi | Default |
|---|---|
| `title` | — |
| `description` | — |
| `confirmText` / `cancelText` | `'Ya, lanjutkan'` / `'Batal'` |
| `variant` | `'default' \| 'warning' \| 'destructive'` — ikon di lingkaran (gaya Preline); `destructive` juga membuat tombol konfirmasi merah |
| `icon` | `Component` — ganti ikon varian, mis. `FileText` untuk "Simpan draf?" |
| `illustration` | nama [ilustrasi](/id/components/illustration) menggantikan ikon, mis. `'success'` setelah simpan, `'error'` saat gagal |
