<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Code Block

A code block with a header, copy button and line numbers. Syntax highlighting comes from `useHighlightedCode` (peer `shiki`).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from '@unuy/vue/code-block'
```

Components: `UiCodeBlock`, `UiCodeBlockActions`, `UiCodeBlockContent`, `UiCodeBlockCopyButton`, `UiCodeBlockFooter`, `UiCodeBlockHeader`, `UiCodeBlockLine`, `UiCodeBlockTitle`, `UiCodeBlockToken` · composable: `useHighlightedCode`

The full API (props, events, slots) is the same as [shadcn-vue Code Block](https://www.shadcn-vue.com/docs/components/code-block); styles already use the UNU tokens.
