<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Button Group

Beberapa tombol yang menyatu.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { ButtonGroup, ButtonGroupText } from '@unuy/vue/button-group'
```

Komponen: `UiButtonGroup`, `UiButtonGroupSeparator`, `UiButtonGroupText`

API lengkap (props, events, slots) sama dengan [shadcn-vue Button Group](https://www.shadcn-vue.com/docs/components/button-group); style sudah memakai token UNU.
