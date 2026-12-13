# Multi Select

Several picks with search; also used as a filter.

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

| Prop | Type | Default |
|---|---|---|
| `v-model` | `string[]` | — |
| `options` | `{ value: string, label: string }[]` | — |
| `placeholder` / `searchPlaceholder` / `emptyText` | `string` | `'Pilih...'` / `'Cari...'` / `'Tidak ada data'` |
| `disabled` | `boolean` | `false` |

One pick with search: `Combobox`. Without search: `Select`.
