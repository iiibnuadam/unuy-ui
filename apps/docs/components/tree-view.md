# Tree View

A nested structure (folders, organization units, menus) on top of the reka-ui `Tree`: keyboard support, single/multiple selection, checkboxes with a partial state.

<script setup>
import { ref } from 'vue'
const items = [
  { id: 'feb', label: 'Fakultas Ekonomi', children: [
    { id: 'mnj', label: 'Manajemen', children: [{ id: 'mnj-s1', label: 'S1 Manajemen' }, { id: 'mnj-s2', label: 'S2 Manajemen' }] },
    { id: 'akt', label: 'Akuntansi' },
  ] },
  { id: 'fst', label: 'Fakultas Sains dan Teknologi', children: [{ id: 'if', label: 'Informatika' }, { id: 'ti', label: 'Teknik Industri', disabled: true }] },
  { id: 'readme', label: 'Panduan.pdf' },
]
const one = ref('akt')
const many = ref(['mnj-s1'])
const expanded = ref(['feb', 'mnj'])
const expanded2 = ref(['feb', 'mnj', 'fst'])
</script>

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiTreeView v-model="one" v-model:expanded="expanded" :items="items" />
    <UiTreeView v-model="many" v-model:expanded="expanded2" :items="items" checkable :show-icons="false" />
  </div>
</Demo>

```vue
<UiTreeView v-model="selectedId" v-model:expanded="open" :items="units" />
<UiTreeView v-model="selectedIds" :items="units" checkable />
```

| Prop | Type | Default |
|---|---|---|
| `items` | `TreeNode[]` — `{ id, label, icon?, children?, disabled? }` | — |
| `v-model` | `string` (one) or `string[]` (`multiple`/`checkable`) | — |
| `v-model:expanded` | `string[]` | `[]` |
| `multiple` | `boolean` | `false` |
| `checkable` | `boolean` — checkboxes; checking a parent checks its children | `false` |
| `showIcons` | `boolean` — folder/file icons for nodes without an `icon` | `true` |
| `disabled` | `boolean` | `false` |

Emits `select(node)`. Slots `label` and `icon` (`{ node }`).
