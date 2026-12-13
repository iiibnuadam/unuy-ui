# Multi Select

Pilihan banyak dengan pencarian; juga dipakai sebagai filter.

<script setup>
import { ref } from 'vue'
const prodi = ref(['if'])
const options = [
  { value: 'if', label: 'Informatika' },
  { value: 'si', label: 'Sistem Informasi' },
  { value: 'ak', label: 'Akuntansi' },
  { value: 'mn', label: 'Manajemen' },
]
</script>

<Demo>
  <div class="w-72"><UiMultiSelect v-model="prodi" :options="options" placeholder="Semua Program Studi" /></div>
</Demo>

```vue
<UiMultiSelect v-model="prodi" :options="options" placeholder="Semua Program Studi" />
```

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `string[]` | — |
| `options` | `{ value: string, label: string }[]` | — |
| `placeholder` / `searchPlaceholder` / `emptyText` | `string` | `'Pilih...'` / `'Cari...'` / `'Tidak ada data'` |
| `disabled` | `boolean` | `false` |

Satu pilihan dengan pencarian: `Combobox`. Tanpa pencarian: `Select`.
