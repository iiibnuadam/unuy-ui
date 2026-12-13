<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Number Field

Input angka dengan tombol tambah/kurang dan format lokal.

<script setup>
import { ref } from 'vue'
const sks = ref(20)
</script>

<Demo>
<UiNumberField v-model="sks" :min="0" :max="24" class="w-40">
  <UiLabel>Jumlah SKS</UiLabel>
  <UiNumberFieldContent>
    <UiNumberFieldDecrement />
    <UiNumberFieldInput />
    <UiNumberFieldIncrement />
  </UiNumberFieldContent>
</UiNumberField>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const sks = ref(20)
</script>

<template>
<UiNumberField v-model="sks" :min="0" :max="24" class="w-40">
  <UiLabel>Jumlah SKS</UiLabel>
  <UiNumberFieldContent>
    <UiNumberFieldDecrement />
    <UiNumberFieldInput />
    <UiNumberFieldIncrement />
  </UiNumberFieldContent>
</UiNumberField>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@unuy/vue/number-field'
```

Komponen: `UiNumberField`, `UiNumberFieldContent`, `UiNumberFieldDecrement`, `UiNumberFieldIncrement`, `UiNumberFieldInput`

API lengkap (props, events, slots) sama dengan [shadcn-vue Number Field](https://www.shadcn-vue.com/docs/components/number-field); style sudah memakai token UNU.
