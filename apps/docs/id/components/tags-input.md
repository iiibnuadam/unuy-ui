<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Tags Input

Input banyak nilai bebas (tag). Untuk pilihan dari daftar pakai [`MultiSelect`](./multi-select).

<script setup>
import { ref } from 'vue'
const tags = ref(['vue', 'nuxt'])
</script>

<Demo>
<UiTagsInput v-model="tags" class="w-full max-w-sm">
  <UiTagsInputItem v-for="t in tags" :key="t" :value="t"><UiTagsInputItemText /><UiTagsInputItemDelete /></UiTagsInputItem>
  <UiTagsInputInput placeholder="Tambah keahlian..." />
</UiTagsInput>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const tags = ref(['vue', 'nuxt'])
</script>

<template>
<UiTagsInput v-model="tags" class="w-full max-w-sm">
  <UiTagsInputItem v-for="t in tags" :key="t" :value="t"><UiTagsInputItemText /><UiTagsInputItemDelete /></UiTagsInputItem>
  <UiTagsInputInput placeholder="Tambah keahlian..." />
</UiTagsInput>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@unuy/vue/tags-input'
```

Komponen: `UiTagsInput`, `UiTagsInputInput`, `UiTagsInputItem`, `UiTagsInputItemDelete`, `UiTagsInputItemText`

API lengkap (props, events, slots) sama dengan [shadcn-vue Tags Input](https://www.shadcn-vue.com/docs/components/tags-input); style sudah memakai token UNU.
