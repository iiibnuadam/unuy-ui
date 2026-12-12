<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Slider

Penggeser nilai atau rentang.

<script setup>
import { ref } from 'vue'
const ipk = ref([2.75, 4])
</script>

<Demo>
<div class="w-full max-w-sm space-y-3">
  <p class="text-sm">IPK {{ ipk[0] }} – {{ ipk[1] }}</p>
  <UiSlider v-model="ipk" :min="0" :max="4" :step="0.05" />
</div>
</Demo>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const ipk = ref([2.75, 4])
</script>

<template>
<div class="w-full max-w-sm space-y-3">
  <p class="text-sm">IPK {{ ipk[0] }} – {{ ipk[1] }}</p>
  <UiSlider v-model="ipk" :min="0" :max="4" :step="0.05" />
</div>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Slider } from '@unuy/vue/slider'
```

Komponen: `UiSlider`

API lengkap (props, events, slots) sama dengan [shadcn-vue Slider](https://www.shadcn-vue.com/docs/components/slider); style sudah memakai token UNU.
