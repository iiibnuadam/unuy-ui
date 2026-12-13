# Import Dialog

Dialog import data dari Excel/CSV: tautan template, catatan, unggah dengan progres dan error. Komponen tidak mem-parsing file; Anda menerima `upload(file)` lalu menampilkan hasil validasi, mis. `DataTable` dengan `rowClass` untuk menyorot baris bermasalah.

<script setup>
import { ref } from 'vue'
const open = ref(false)
const loading = ref(false)
const progress = ref(0)
function upload() {
  loading.value = true
  progress.value = 0
  const t = setInterval(() => {
    progress.value += 20
    if (progress.value >= 100) { clearInterval(t); loading.value = false; open.value = false }
  }, 300)
}
</script>

<Demo center>
  <UiButton variant="outline" @click="open = true">Import Data Kelas</UiButton>
  <UiImportDialog
    v-model:open="open"
    title="Import Data Kelas"
    template-href="#"
    :notes="['Satu baris = satu kelas', 'Kolom Kode Kelas wajib diisi']"
    :loading="loading"
    :progress="progress"
    @upload="upload"
  />
</Demo>

```vue
<UiImportDialog v-model:open="open" template-href="/template/kelas.xlsx" :loading="uploading" :progress="pct" :error="err" @upload="importFile" />

<!-- review -->
<UiDataTable :columns="cols" :data="rows" :row-class="r => r.errors.length && 'bg-warning/10'" />
```

| Prop | Tipe | Default |
|---|---|---|
| `v-model:open` | `boolean` | `false` |
| `title` / `description` | `string` | `'Import Data'` / teks bawaan |
| `templateHref` / `templateLabel` | `string` | — / `'Unduh template'` |
| `accept` | `string` | `'.xlsx,.xls,.csv'` |
| `maxSizeMb` | `number` | `10` |
| `notes` | `string[]` — kotak peringatan | — |
| `loading` / `progress` | `boolean` / `number` | — |
| `error` | `string \| null` | — |
| `submitLabel` / `cancelLabel` | `string` | `'Import'` / `'Batalkan'` |

Emit `upload(file: File)`.
