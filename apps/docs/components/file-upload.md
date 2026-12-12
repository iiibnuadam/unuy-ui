# File Upload

Dropzone dengan pratinjau gambar dan validasi ukuran.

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

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `(File \| string)[]` — string = URL file yang sudah ada | `[]` |
| `accept` | `string` | — |
| `maxSizeMb` | `number` | `5` |
| `multiple` | `boolean` | `false` |
| `hint` | `string` | `'PNG, JPG atau PDF, maks 5MB'` |
| `label` / `browseLabel` | `string` | `'Seret file Anda ke sini atau'` / `'Telusuri'` |
| `maxFiles` | `number` | — |
| `progress` | `(number \| undefined)[]` — progres per file (0–100), urutan sama dengan model; 100 = ikon centang | — |
| `fileErrors` | `(string \| undefined)[]` — error per file, baris jadi merah | — |
| `invalid` / `disabled` | `boolean` | `false` |

Emit `error(message)` saat file ditolak.

## Progres unggah

<Demo>
  <div class="w-full max-w-md"><UiFileUpload :model-value="demoFiles" multiple :progress="[100, 45, 25]" :file-errors="[undefined, undefined, 'Gagal mengunggah']" /></div>
</Demo>

```vue
<UiFileUpload v-model="files" multiple :progress="progress" :file-errors="errors" />
```

`progress` dan `fileErrors` diisi dari proses unggah Anda (mis. `onUploadProgress` axios).
