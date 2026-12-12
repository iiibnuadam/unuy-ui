# Search Input

Input pencarian `rounded-full` dengan ikon dan tombol hapus.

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

Debounce di halaman: `const debounced = refDebounced(search, 300)` (`@vueuse/core`).

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `string` | `''` |
| `placeholder` | `string` | `'Cari...'` |
| `clearable` | `boolean` | `true` |
