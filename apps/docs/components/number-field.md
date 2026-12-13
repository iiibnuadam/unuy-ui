<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Number Field

A number input with plus/minus buttons and locale formatting.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '@unuy/vue/number-field'
```

Components: `UiNumberField`, `UiNumberFieldContent`, `UiNumberFieldDecrement`, `UiNumberFieldIncrement`, `UiNumberFieldInput`

The full API (props, events, slots) is the same as [shadcn-vue Number Field](https://www.shadcn-vue.com/docs/components/number-field); styles already use the UNU tokens.
