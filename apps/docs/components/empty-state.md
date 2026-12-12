# Empty State

Dua kondisi wajib dibedakan: **belum ada data** dan **pencarian tidak ditemukan**. `DataTable` memilih otomatis lewat prop `searchActive`.

<script setup>
import { Plus } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <UiEmptyState title="Belum Ada Data Mahasiswa" description='Klik "Tambah Mahasiswa" untuk membuat data baru.'>
      <UiButton size="sm"><Plus /> Tambah Mahasiswa</UiButton>
    </UiEmptyState>
    <UiEmptyState variant="search" />
  </div>
</Demo>

```vue
<UiEmptyState title="Belum Ada Data Mahasiswa" description='Klik "Tambah Mahasiswa" untuk membuat data baru.'>
  <UiButton size="sm"><Plus /> Tambah Mahasiswa</UiButton>
</UiEmptyState>
<UiEmptyState variant="search" />
```

| Prop | Tipe | Default |
|---|---|---|
| `variant` | `'empty' \| 'search'` | `'empty'` |
| `title`, `description` | `string` | teks bawaan per varian |
| `icon` | `Component` | `Inbox` / `SearchX` |
| `image` | `string` — URL ilustrasi, menggantikan ikon | — |
| slot default | tombol aksi | — |
