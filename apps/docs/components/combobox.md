<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Combobox

Pick one item from a long list, with search. For several picks: [`MultiSelect`](./multi-select).

<script setup>
import { ref } from 'vue'
import { Check, ChevronsUpDown } from '@lucide/vue'
const prodi = ref()
const options = ['Informatika', 'Sistem Informasi', 'Akuntansi', 'Manajemen', 'Farmasi']
</script>

<Demo>
<UiCombobox v-model="prodi">
  <UiComboboxAnchor as-child>
    <UiComboboxTrigger as-child>
      <UiButton variant="outline" class="w-64 justify-between">{{ prodi ?? 'Pilih program studi' }}<ChevronsUpDown class="opacity-50" /></UiButton>
    </UiComboboxTrigger>
  </UiComboboxAnchor>
  <UiComboboxList class="w-64">
    <UiComboboxInput placeholder="Cari prodi..." />
    <UiComboboxEmpty>Tidak ditemukan</UiComboboxEmpty>
    <UiComboboxGroup>
      <UiComboboxItem v-for="o in options" :key="o" :value="o">{{ o }}<UiComboboxItemIndicator><Check /></UiComboboxItemIndicator></UiComboboxItem>
    </UiComboboxGroup>
  </UiComboboxList>
</UiCombobox>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Check, ChevronsUpDown } from '@lucide/vue'
const prodi = ref()
const options = ['Informatika', 'Sistem Informasi', 'Akuntansi', 'Manajemen', 'Farmasi']
</script>

<template>
<UiCombobox v-model="prodi">
  <UiComboboxAnchor as-child>
    <UiComboboxTrigger as-child>
      <UiButton variant="outline" class="w-64 justify-between">{{ prodi ?? 'Pilih program studi' }}<ChevronsUpDown class="opacity-50" /></UiButton>
    </UiComboboxTrigger>
  </UiComboboxAnchor>
  <UiComboboxList class="w-64">
    <UiComboboxInput placeholder="Cari prodi..." />
    <UiComboboxEmpty>Tidak ditemukan</UiComboboxEmpty>
    <UiComboboxGroup>
      <UiComboboxItem v-for="o in options" :key="o" :value="o">{{ o }}<UiComboboxItemIndicator><Check /></UiComboboxItemIndicator></UiComboboxItem>
    </UiComboboxGroup>
  </UiComboboxList>
</UiCombobox>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Combobox, ComboboxAnchor, ComboboxEmpty, ComboboxGroup, ComboboxInput, ComboboxItem, ComboboxItemIndicator, ComboboxList, ComboboxTrigger } from '@unuy/vue/combobox'
```

Components: `UiCombobox`, `UiComboboxAnchor`, `UiComboboxEmpty`, `UiComboboxGroup`, `UiComboboxInput`, `UiComboboxItem`, `UiComboboxItemIndicator`, `UiComboboxList`, `UiComboboxSeparator`, `UiComboboxTrigger`, `UiComboboxViewport`

The full API (props, events, slots) is the same as [shadcn-vue Combobox](https://www.shadcn-vue.com/docs/components/combobox); styles already use the UNU tokens.
