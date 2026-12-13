# Loader

Layar tunggu untuk proses yang harus ditunggu user: login SSO, pindah modul/peran, impor besar. Untuk tombol pakai `loading` di `Button`, untuk isi halaman pakai `Skeleton`.

<script setup>
import { useLoader } from '@unuy/vue'
const loader = useLoader()
function demo() {
  loader.wrap(() => new Promise(r => setTimeout(r, 1500)), { title: 'Menyiapkan Sesi', description: 'Menghubungkan akun Google Anda dengan sistem...' })
}
</script>

<Demo>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <div class="rounded-xl border"><UiLoader title="Memproses Login Google" description="Menghubungkan akun Google Anda dengan sistem..." /></div>
    <div class="rounded-xl border"><UiLoader variant="illustration" description="Mohon tunggu terlebih dahulu..." /></div>
  </div>
  <div class="mt-4 flex justify-center">
    <UiButton variant="outline" @click="demo">Coba loader layar penuh</UiButton>
  </div>
  <UiLoaderProvider />
</Demo>

```vue
<!-- Di dalam halaman / kartu -->
<UiLoader title="Memproses Login Google" description="Menghubungkan akun Google Anda dengan sistem..." />
<UiLoader variant="illustration" description="Mohon tunggu terlebih dahulu..." />

<!-- Halaman callback SSO: layar penuh -->
<UiLoader fullscreen title="Menyiapkan Sesi" />
```

## Loader global

Pasang `LoaderProvider` sekali di `app.vue` (starter sudah memasangnya), lalu panggil dari mana saja:

```ts
const loader = useLoader()

// otomatis tampil lalu hilang, juga kalau gagal
await loader.wrap(() => authService.switchRole(role), { title: 'Menyiapkan Sesi' })

// atau manual
loader.show('Mengimpor data')
try { await importFile(file) }
finally { loader.hide() }
```

Panggilan bertumpuk aman: loader baru hilang setelah `hide()` terakhir.

## Props

| Prop | Tipe | Default |
|---|---|---|
| `variant` | `'logo'` (emblem UNU dalam cincin berputar + bar) · `'illustration'` (gambar `tasks`) | `'logo'` |
| `title` | `string` | `'Mohon Tunggu'` |
| `description` | `string` | — |
| `fullscreen` | `boolean` — menutup seluruh layar | `false` |
| `logoSrc` | `string` — logo lain di tengah cincin | emblem UNU |
| slot default | tombol, mis. "Batal" | — |

`LoaderProvider` menerima `variant`. `useLoader()` mengembalikan `show(title | { title, description })`, `hide()`, `wrap(fn, options)`.

## Import

```ts
import { Loader, LoaderProvider, useLoader } from '@unuy/vue/loader'
```
