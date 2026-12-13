# Button

The shadcn-vue Button with the UNU shape (`rounded-lg`, `shadow-xs`), a `success` variant and a `loading` prop.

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

| Prop | Type | Default |
|---|---|---|
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'ghost' \| 'link' \| 'destructive' \| 'success' \| 'gold'` | `'default'` |
| `size` | `'default' \| 'xs' \| 'sm' \| 'lg' \| 'icon' \| 'icon-xs' \| 'icon-sm' \| 'icon-lg'` | `'default'` |
| `loading` | `boolean` — spinner + disabled | `false` |
| `as` / `as-child` | from the reka-ui `Primitive` | `'button'` |

Rule: primary actions always have an icon + text; icon-only buttons need an `aria-label`.
