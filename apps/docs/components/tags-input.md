<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Tags Input

An input for several free-text values (tags). To pick from a list use [`MultiSelect`](./multi-select).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { TagsInput, TagsInputInput, TagsInputItem, TagsInputItemDelete, TagsInputItemText } from '@unuy/vue/tags-input'
```

Components: `UiTagsInput`, `UiTagsInputInput`, `UiTagsInputItem`, `UiTagsInputItemDelete`, `UiTagsInputItemText`

The full API (props, events, slots) is the same as [shadcn-vue Tags Input](https://www.shadcn-vue.com/docs/components/tags-input); styles already use the UNU tokens.
