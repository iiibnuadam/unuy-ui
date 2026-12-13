# Illustration

Ilustrasi standar UNU (gaya "UNU line": garis hijau dengan latar lembut, merah/kuning untuk gagal/peringatan). Gambarnya ikut di paket, jadi tidak perlu menyalin PNG ke `public/` lagi. Setiap gambar dimuat terpisah, hanya saat dipakai.

<script setup>
import { illustrationNames } from '@unuy/vue'
</script>

<Demo>
  <div class="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
    <div v-for="n in illustrationNames" :key="n" class="flex flex-col items-center gap-2 rounded-xl border p-4">
      <UiIllustration :name="n" class="w-36" />
      <code class="text-xs">{{ n }}</code>
    </div>
  </div>
</Demo>

```vue
<UiIllustration name="documents" />
<UiIllustration name="success" class="w-36" />
```

## Kapan dipakai

| Nama | Untuk | Sudah dipakai otomatis oleh |
|---|---|---|
| `empty` | belum ada data di tabel/daftar | `EmptyState`, `DataTable` |
| `search` | pencarian atau filter tidak menemukan apa pun | `EmptyState variant="search"`, `DataTable :search-active` |
| `documents` | pilih filter dulu, belum ada dokumen, impor | — |
| `tasks` | tidak ada tugas, mohon tunggu | `Loader variant="illustration"` |
| `locked` | fitur dikunci, tidak punya akses | — (`ErrorPage :code="403" illustration="locked"`) |
| `success` | berhasil disimpan / dikirim | — (`useConfirm({ illustration: 'success' })`) |
| `error` | gagal | — |
| `warning` | periksa dulu sebelum lanjut | — |
| `danger` | aksi berbahaya atau diblokir | — |
| `document-warning` | dokumen bermasalah (hasil impor, validasi) | — |
| `document-parse` | dokumen sedang dibaca / diproses AI | — |
| `connection-error` | login atau koneksi gagal (callback SSO) | — |

## Props

| Prop | Tipe | Default |
|---|---|---|
| `name` | salah satu `illustrationNames` | — |
| `alt` | `string` — isi hanya kalau teks di sebelahnya tidak menjelaskan gambar | `''` (dekoratif) |
| `class` | ukuran: lebar menentukan, rasio tetap 5:4 | `w-50` |

::: tip Jangan salin gambar lama
Repo lama menyimpan salinan sendiri (`NotFound.png`, `EmptyInbox.png`, `NoDocuments.svg`, `Done.png`, …). Ganti dengan `<UiIllustration>` atau `<UiEmptyState>`. Gaya lama (Storyset abu-abu, ikon flat) tidak dipakai lagi.
:::

## Import

```ts
import { Illustration, illustrationNames, type IllustrationName } from '@unuy/vue/illustration'
```
