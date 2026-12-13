# Search Input

A search input with an icon and a clear button.

<script setup>
import { ref } from 'vue'
const q = ref('')
</script>

<Demo>
  <UiSearchInput v-model="q" placeholder="Cari mahasiswa..." />
  <span class="text-muted-foreground self-center text-sm">value: "{{ q }}"</span>
</Demo>

```vue
<UiSearchInput v-model="search" placeholder="Cari mahasiswa..." />
```

Use `:debounce="300"` so the model only changes once the user stops typing.

| Prop | Type | Default |
|---|---|---|
| `v-model` | `string` | `''` |
| `placeholder` | `string` | `'Cari...'` |
| `clearable` | `boolean` | `true` |
| `debounce` | `number` (ms) | `0` |
| `disabled` | `boolean` | `false` |
