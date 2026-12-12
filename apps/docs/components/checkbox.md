<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Checkbox

Kotak centang. Dalam form, bungkus dengan `Field` atau `FormItem`.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Checkbox } from '@unuy/vue/checkbox'
```

Komponen: `UiCheckbox`

API lengkap (props, events, slots) sama dengan [shadcn-vue Checkbox](https://www.shadcn-vue.com/docs/components/checkbox); style sudah memakai token UNU.
