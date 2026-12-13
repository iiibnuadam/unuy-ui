# Button

shadcn-vue Button dengan bentuk UNU (`rounded-lg`, `shadow-xs`), varian `success`, dan prop `loading`.

<script setup>
import { Plus, Trash2 } from '@lucide/vue'
</script>

<Demo center>
  <UiButton><Plus /> Tambah Data</UiButton>
  <UiButton variant="outline">Batal</UiButton>
  <UiButton variant="secondary">Sekunder</UiButton>
  <UiButton variant="ghost">Ghost</UiButton>
  <UiButton variant="success">Setujui</UiButton>
  <UiButton variant="gold">Daftar Sekarang</UiButton>
  <UiButton variant="destructive"><Trash2 /> Hapus</UiButton>
  <UiButton variant="link">Link</UiButton>
  <UiButton loading>Menyimpan</UiButton>
</Demo>

```vue
<UiButton><Plus /> Tambah Data</UiButton>
<UiButton variant="outline">Batal</UiButton>
<UiButton :loading="saving">Simpan</UiButton>
```

| Prop | Tipe | Default |
|---|---|---|
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'link' \| 'destructive' \| 'success' \| 'gold'` | `'default'` |
| `size` | `'default' \| 'xs' \| 'sm' \| 'lg' \| 'icon' \| 'icon-xs' \| 'icon-sm' \| 'icon-lg'` | `'default'` |
| `loading` | `boolean` — spinner + disabled | `false` |
| `as` / `as-child` | dari reka-ui `Primitive` | `'button'` |

Aturan: aksi utama selalu ikon + teks; tombol icon-only wajib `aria-label`.
