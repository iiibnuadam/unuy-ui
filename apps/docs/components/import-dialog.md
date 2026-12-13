# Import Dialog

A dialog to import data from Excel/CSV: a template link, notes, and an upload with progress and errors. It does not parse the file; you receive `upload(file)` and then show the validation result, e.g. a `DataTable` with `rowClass` to highlight rows with problems.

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

| Prop | Type | Default |
|---|---|---|
| `v-model:open` | `boolean` | `false` |
| `title` / `description` | `string` | `'Import Data'` / built-in text |
| `templateHref` / `templateLabel` | `string` | — / `'Unduh template'` |
| `accept` | `string` | `'.xlsx,.xls,.csv'` |
| `maxSizeMb` | `number` | `10` |
| `notes` | `string[]` — a warning box | — |
| `loading` / `progress` | `boolean` / `number` | — |
| `error` | `string \| null` | — |
| `submitLabel` / `cancelLabel` | `string` | `'Import'` / `'Batalkan'` |

Emits `upload(file: File)`.
