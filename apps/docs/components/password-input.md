# Password Input

A password field with a show button, a strength bar and a requirements checklist (the "Strong Password" pattern in Figma).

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

| Prop | Type | Default |
|---|---|---|
| `v-model` | `string` | `''` |
| `showStrength` | `boolean` — segmented bar | `false` |
| `showHints` | `boolean` — level + checklist | `false` |
| `minLength` | `number` — for the built-in rules | `8` |
| `rules` | `{ label, test(value) }[]` — replaces the built-in rules | length, lowercase, uppercase, number, symbol |
| `toggleable` | `boolean` — eye button | `true` |
| `id` / `name` / `placeholder` / `autocomplete` | `string` | `autocomplete: 'new-password'` |
| `disabled` / `required` / `invalid` | `boolean` | `false` |
| `inputClass` | `string` | — |

Exposed refs: `score`, `level` (`'Kosong' \| 'Lemah' \| 'Sedang' \| 'Kuat'`, i.e. empty/weak/medium/strong), `valid` — e.g. to disable the save button.
