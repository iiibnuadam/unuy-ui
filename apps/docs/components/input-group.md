<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Input Group

An input with an icon, text or button before or after it.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@unuy/vue/input-group'
```

Components: `UiInputGroup`, `UiInputGroupAddon`, `UiInputGroupButton`, `UiInputGroupInput`, `UiInputGroupText`, `UiInputGroupTextarea`

The full API (props, events, slots) is the same as [shadcn-vue Input Group](https://www.shadcn-vue.com/docs/components/input-group); styles already use the UNU tokens.
