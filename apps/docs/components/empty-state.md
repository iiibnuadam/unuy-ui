# Empty State

Always tell two cases apart: **no data yet** and **nothing found for a search**. `DataTable` picks the right one through its `searchActive` prop. The pictures are the `empty` and `search` [standard illustrations](/components/illustration).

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

| Prop | Type | Default |
|---|---|---|
| `variant` | `'empty' \| 'search'` | `'empty'` |
| `title`, `description` | `string` | built-in text per variant |
| `illustration` | an [illustration](/components/illustration) name, or `false` for an icon | `'empty'` / `'search'` |
| `icon` | `Component` — show an icon (in a circle) instead of the illustration | — |
| `image` | `string` — URL of your own picture | — |
| default slot | action buttons | — |
