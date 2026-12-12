# Search Input

Input pencarian dengan ikon dan tombol hapus.

<script setup>
import { ref } from 'vue'
const q = ref('')
</script>

<Demo>
  <UiSearchInput v-model="q" placeholder="Cari mahasiswa..." />
  <span class="text-muted-foreground self-center text-sm">nilai: "{{ q }}"</span>
</Demo>

```vue
<UiSearchInput v-model="search" placeholder="Cari mahasiswa..." />
```

Pakai `:debounce="300"` agar model baru berubah setelah pengguna berhenti mengetik.

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `string` | `''` |
| `placeholder` | `string` | `'Cari...'` |
| `clearable` | `boolean` | `true` |
| `debounce` | `number` (ms) | `0` |
| `disabled` | `boolean` | `false` |
