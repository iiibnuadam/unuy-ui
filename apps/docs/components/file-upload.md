# File Upload

A dropzone with image previews and size validation.

<script setup>
import { ref } from 'vue'
const files = ref([])
const demoFiles = [new File(['x'.repeat(7000)], 'laporan-akademik.xlsx'), new File(['x'.repeat(9000)], 'foto-kegiatan.jpg'), new File(['x'], 'sertifikat.pdf')]
</script>

<Demo>
  <div class="w-full max-w-md"><UiFileUpload v-model="files" accept="image/*,.pdf" multiple /></div>
</Demo>

```vue
<UiFileUpload v-model="files" accept="image/*,.pdf" :max-size-mb="5" multiple @error="toast.error" />
```

| Prop | Type | Default |
|---|---|---|
| `v-model` | `(File \| string)[]` — a string is the URL of an existing file | `[]` |
| `accept` | `string` | — |
| `maxSizeMb` | `number` | `5` |
| `multiple` | `boolean` | `false` |
| `hint` | `string` | `'PNG, JPG atau PDF, maks 5MB'` |
| `label` / `browseLabel` | `string` | `'Seret file Anda ke sini atau'` / `'Telusuri'` |
| `maxFiles` | `number` | — |
| `progress` | `(number \| undefined)[]` — progress per file (0–100), in model order; 100 = check icon | — |
| `fileErrors` | `(string \| undefined)[]` — an error per file; the row turns red | — |
| `invalid` / `disabled` | `boolean` | `false` |

Emits `error(message)` when a file is rejected.

## Upload progress

<Demo>
  <div class="w-full max-w-md"><UiFileUpload :model-value="demoFiles" multiple :progress="[100, 45, 25]" :file-errors="[undefined, undefined, 'Gagal mengunggah']" /></div>
</Demo>

```vue
<UiFileUpload v-model="files" multiple :progress="progress" :file-errors="errors" />
```

Fill `progress` and `fileErrors` from your upload code (e.g. axios `onUploadProgress`).
