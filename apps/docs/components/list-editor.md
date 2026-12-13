# List Editor

An input, an Add button and a list with delete. For categories, requirements and simple tags (the "Kategori" dialog and "Persyaratan" field pattern from the Website Builder). An empty list shows the standard illustration.

<script setup>
import { ref } from 'vue'
const cats = ref(['Akademik', 'Karir & Magang', 'Kemahasiswaan'])
const reqs = ref([])
</script>

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiListEditor v-model="cats" placeholder="Nama kategori" />
    <UiListEditor v-model="reqs" placeholder="Tulis persyaratan" numbered empty-title="Persyaratan belum ditambahkan" />
  </div>
</Demo>

```vue
<UiListEditor v-model="kategori" placeholder="Nama kategori" @add="simpan" @remove="hapus" />
```

| Prop | Type | Default |
|---|---|---|
| `v-model` | `string[]` | `[]` |
| `placeholder` / `addLabel` | `string` | `'Tulis lalu tekan Enter'` / `'Tambah'` |
| `emptyTitle` / `emptyDescription` | `string` | built-in text |
| `searchAfter` | `number \| false` — a search box shows when there are more items than this | `5` |
| `max` | `number` | — |
| `allowDuplicates` | `boolean` (case-insensitive check) | `false` |
| `numbered` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

Emits `add(value)`, `remove(value, index)`. Slot `item` (`{ value, index }`).
