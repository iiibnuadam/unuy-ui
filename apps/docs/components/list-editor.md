# List Editor

Input + tombol Tambah + daftar dengan hapus. Untuk kategori, persyaratan, tag sederhana (pola dialog "Kategori" dan field "Persyaratan" di Website Builder).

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

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `string[]` | `[]` |
| `placeholder` / `addLabel` | `string` | `'Tulis lalu tekan Enter'` / `'Tambah'` |
| `emptyTitle` / `emptyDescription` | `string` | teks bawaan |
| `searchAfter` | `number \| false` — kotak cari muncul jika item lebih dari ini | `5` |
| `max` | `number` | — |
| `allowDuplicates` | `boolean` (cek tanpa beda huruf besar/kecil) | `false` |
| `numbered` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |

Emit `add(value)`, `remove(value, index)`. Slot `item` (`{ value, index }`).
