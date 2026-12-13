# Password Input

Field password dengan tombol tampilkan, bar kekuatan, dan checklist syarat (pola "Strong Password" di Figma).

<script setup>
import { ref } from 'vue'
const a = ref('')
const b = ref('rahasia1')
</script>

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiPasswordInput v-model="a" show-strength />
    <UiPasswordInput v-model="b" show-strength show-hints />
  </div>
</Demo>

```vue
<UiPasswordInput v-model="password" show-strength show-hints />
```

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `string` | `''` |
| `showStrength` | `boolean` — bar bersegmen | `false` |
| `showHints` | `boolean` — level + checklist | `false` |
| `minLength` | `number` — untuk aturan bawaan | `8` |
| `rules` | `{ label, test(value) }[]` — ganti aturan bawaan | panjang, huruf kecil, huruf besar, angka, simbol |
| `toggleable` | `boolean` — tombol mata | `true` |
| `id` / `name` / `placeholder` / `autocomplete` | `string` | `autocomplete: 'new-password'` |
| `disabled` / `required` / `invalid` | `boolean` | `false` |
| `inputClass` | `string` | — |

Ref terekspos: `score`, `level` (`'Kosong' \| 'Lemah' \| 'Sedang' \| 'Kuat'`), `valid` — mis. untuk menonaktifkan tombol simpan.
