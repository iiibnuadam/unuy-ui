<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Code Block

Blok kode dengan header, tombol salin, dan nomor baris. Highlight sintaks lewat `useHighlightedCode` (peer `shiki`).

<script setup>
const code = 'pnpm add @unuy/vue\npnpm add -D tailwindcss'
</script>

<Demo>
<UiCodeBlock class="w-full max-w-lg">
  <UiCodeBlockHeader>
    <UiCodeBlockTitle>Terminal</UiCodeBlockTitle>
    <UiCodeBlockActions><UiCodeBlockCopyButton :value="code" /></UiCodeBlockActions>
  </UiCodeBlockHeader>
  <UiCodeBlockContent line-numbers>{{ code }}</UiCodeBlockContent>
</UiCodeBlock>
</Demo>

```vue
<script setup lang="ts">
const code = 'pnpm add @unuy/vue\npnpm add -D tailwindcss'
</script>

<template>
<UiCodeBlock class="w-full max-w-lg">
  <UiCodeBlockHeader>
    <UiCodeBlockTitle>Terminal</UiCodeBlockTitle>
    <UiCodeBlockActions><UiCodeBlockCopyButton :value="code" /></UiCodeBlockActions>
  </UiCodeBlockHeader>
  <UiCodeBlockContent line-numbers>{{ code }}</UiCodeBlockContent>
</UiCodeBlock>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@unuy/vue/code-block'
```

Komponen: `UiCodeBlock`, `UiCodeBlockActions`, `UiCodeBlockContent`, `UiCodeBlockCopyButton`, `UiCodeBlockFooter`, `UiCodeBlockHeader`, `UiCodeBlockLine`, `UiCodeBlockTitle`, `UiCodeBlockToken` · composable: `useHighlightedCode`

API lengkap (props, events, slots) sama dengan [shadcn-vue Code Block](https://www.shadcn-vue.com/docs/components/code-block); style sudah memakai token UNU.
