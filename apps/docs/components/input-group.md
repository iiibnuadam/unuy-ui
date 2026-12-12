<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Input Group

Input dengan ikon, teks, atau tombol di depan/belakang.

<script setup>
import { Search } from '@lucide/vue'
</script>

<Demo>
<div class="grid w-full max-w-sm gap-3">
  <UiInputGroup>
    <UiInputGroupAddon><Search /></UiInputGroupAddon>
    <UiInputGroupInput placeholder="Cari mahasiswa..." />
  </UiInputGroup>
  <UiInputGroup>
    <UiInputGroupAddon><UiInputGroupText>Rp</UiInputGroupText></UiInputGroupAddon>
    <UiInputGroupInput placeholder="0" inputmode="numeric" />
    <UiInputGroupAddon align="inline-end"><UiInputGroupText>/semester</UiInputGroupText></UiInputGroupAddon>
  </UiInputGroup>
  <UiInputGroup>
    <UiInputGroupInput placeholder="nama" />
    <UiInputGroupAddon align="inline-end"><UiInputGroupText>@unu-jogja.ac.id</UiInputGroupText></UiInputGroupAddon>
  </UiInputGroup>
</div>
</Demo>

```vue
<script setup lang="ts">
import { Search } from '@lucide/vue'
</script>

<template>
<div class="grid w-full max-w-sm gap-3">
  <UiInputGroup>
    <UiInputGroupAddon><Search /></UiInputGroupAddon>
    <UiInputGroupInput placeholder="Cari mahasiswa..." />
  </UiInputGroup>
  <UiInputGroup>
    <UiInputGroupAddon><UiInputGroupText>Rp</UiInputGroupText></UiInputGroupAddon>
    <UiInputGroupInput placeholder="0" inputmode="numeric" />
    <UiInputGroupAddon align="inline-end"><UiInputGroupText>/semester</UiInputGroupText></UiInputGroupAddon>
  </UiInputGroup>
  <UiInputGroup>
    <UiInputGroupInput placeholder="nama" />
    <UiInputGroupAddon align="inline-end"><UiInputGroupText>@unu-jogja.ac.id</UiInputGroupText></UiInputGroupAddon>
  </UiInputGroup>
</div>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@unuy/vue/input-group'
```

Komponen: `UiInputGroup`, `UiInputGroupAddon`, `UiInputGroupButton`, `UiInputGroupInput`, `UiInputGroupText`, `UiInputGroupTextarea`

API lengkap (props, events, slots) sama dengan [shadcn-vue Input Group](https://www.shadcn-vue.com/docs/components/input-group); style sudah memakai token UNU.
