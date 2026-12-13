# Empty State

Dua kondisi wajib dibedakan: **belum ada data** dan **pencarian tidak ditemukan**. `DataTable` memilih otomatis lewat prop `searchActive`. Gambarnya memakai [ilustrasi standar](/id/components/illustration) `empty` dan `search`.

<script setup>
import { Plus } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <UiEmptyState title="Belum Ada Data Mahasiswa" description='Klik "Tambah Mahasiswa" untuk membuat data baru.'>
      <UiButton size="sm"><Plus /> Tambah Mahasiswa</UiButton>
    </UiEmptyState>
    <UiEmptyState variant="search" />
    <UiEmptyState illustration="documents" title="Pilih filter terlebih dahulu" description="Pilih tahun akademik dan program studi untuk melihat data." />
    <UiEmptyState :icon="Plus" title="Pakai ikon" description="Kalau ilustrasi terlalu besar, misalnya di dalam kartu kecil." class="p-8" />
  </div>
</Demo>

```vue
<UiEmptyState title="Belum Ada Data Mahasiswa" description='Klik "Tambah Mahasiswa" untuk membuat data baru.'>
  <UiButton size="sm"><Plus /> Tambah Mahasiswa</UiButton>
</UiEmptyState>
<UiEmptyState variant="search" />
<UiEmptyState illustration="documents" title="Pilih filter terlebih dahulu" description="Pilih tahun akademik dan program studi untuk melihat data." />
```

| Prop | Tipe | Default |
|---|---|---|
| `variant` | `'empty' \| 'search'` | `'empty'` |
| `title`, `description` | `string` | teks bawaan per varian |
| `illustration` | nama [ilustrasi](/id/components/illustration), atau `false` untuk ikon | `'empty'` / `'search'` |
| `icon` | `Component` — tampilkan ikon (dalam lingkaran) alih-alih ilustrasi | — |
| `image` | `string` — URL gambar sendiri | — |
| slot default | tombol aksi | — |
