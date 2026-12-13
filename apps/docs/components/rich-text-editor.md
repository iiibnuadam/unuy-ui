# Rich Text Editor

Editor berbasis Tiptap. Butuh dependensi opsional:

::: code-group

```bash [pnpm]
pnpm add @tiptap/vue-3 @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/pm
```

```bash [npm]
npm i @tiptap/vue-3 @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/pm
```

```bash [yarn]
yarn add @tiptap/vue-3 @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/pm
```

```bash [bun]
bun add @tiptap/vue-3 @tiptap/starter-kit @tiptap/extension-placeholder @tiptap/pm
```

:::

<script setup>
import { ref } from 'vue'
const html = ref('<p>Deskripsi <strong>mata kuliah</strong>...</p>')
</script>

<Demo>
  <ClientOnly><div class="w-full"><UiRichTextEditor v-model="html" /></div></ClientOnly>
</Demo>

```vue
<UiRichTextEditor v-model="description" placeholder="Tulis deskripsi..." />
```

`v-model` berupa HTML (string kosong bila editor kosong). Props: `placeholder`, `disabled`.
