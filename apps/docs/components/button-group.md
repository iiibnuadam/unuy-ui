<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Button Group

Several buttons joined together.

<script setup>
import { ChevronLeft, ChevronRight } from '@lucide/vue'
</script>

<Demo center>
<UiButtonGroup>
  <UiButton variant="outline" size="icon" aria-label="Sebelumnya"><ChevronLeft /></UiButton>
  <UiButtonGroupText>Halaman 2 dari 9</UiButtonGroupText>
  <UiButton variant="outline" size="icon" aria-label="Berikutnya"><ChevronRight /></UiButton>
</UiButtonGroup>
<UiButtonGroup>
  <UiButton variant="outline">Hari</UiButton>
  <UiButton variant="outline">Minggu</UiButton>
  <UiButton variant="outline">Bulan</UiButton>
</UiButtonGroup>
</Demo>

```vue
<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
</script>

<template>
<UiButtonGroup>
  <UiButton variant="outline" size="icon" aria-label="Sebelumnya"><ChevronLeft /></UiButton>
  <UiButtonGroupText>Halaman 2 dari 9</UiButtonGroupText>
  <UiButton variant="outline" size="icon" aria-label="Berikutnya"><ChevronRight /></UiButton>
</UiButtonGroup>
<UiButtonGroup>
  <UiButton variant="outline">Hari</UiButton>
  <UiButton variant="outline">Minggu</UiButton>
  <UiButton variant="outline">Bulan</UiButton>
</UiButtonGroup>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { ButtonGroup, ButtonGroupText } from '@unuy/vue/button-group'
```

Components: `UiButtonGroup`, `UiButtonGroupSeparator`, `UiButtonGroupText`

The full API (props, events, slots) is the same as [shadcn-vue Button Group](https://www.shadcn-vue.com/docs/components/button-group); styles already use the UNU tokens.
