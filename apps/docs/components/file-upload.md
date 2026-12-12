# File Upload

Dropzone dengan pratinjau gambar dan validasi ukuran.

<script setup>
import { ref } from 'vue'
const files = ref([])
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

Emit `error(message)` saat file ditolak.
