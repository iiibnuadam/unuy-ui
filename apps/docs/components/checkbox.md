<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Checkbox

A checkbox. In a form, wrap it in `Field` or `FormItem`.

<script setup>
import { ref } from 'vue'
const agree = ref(true)
</script>

<Demo>
<div class="flex items-center gap-2">
  <UiCheckbox id="agree" v-model="agree" />
  <UiLabel for="agree">Saya menyetujui syarat dan ketentuan</UiLabel>
</div>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const agree = ref(true)
</script>

<template>
<div class="flex items-center gap-2">
  <UiCheckbox id="agree" v-model="agree" />
  <UiLabel for="agree">Saya menyetujui syarat dan ketentuan</UiLabel>
</div>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Checkbox } from '@unuy/vue/checkbox'
```

Components: `UiCheckbox`

The full API (props, events, slots) is the same as [shadcn-vue Checkbox](https://www.shadcn-vue.com/docs/components/checkbox); styles already use the UNU tokens.
