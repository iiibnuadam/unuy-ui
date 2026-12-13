<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Toggle

Tombol dua keadaan (on/off).

<script setup>
import { Bold, Italic } from '@lucide/vue'
</script>

<Demo center>
<UiToggle aria-label="Tebal"><Bold /></UiToggle>
<UiToggle variant="outline" aria-label="Miring"><Italic /></UiToggle>
</Demo>

```vue
<script setup lang="ts">
import { Bold, Italic } from '@lucide/vue'
</script>

<template>
<UiToggle aria-label="Tebal"><Bold /></UiToggle>
<UiToggle variant="outline" aria-label="Miring"><Italic /></UiToggle>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Toggle } from '@unuy/vue/toggle'
```

Komponen: `UiToggle`

API lengkap (props, events, slots) sama dengan [shadcn-vue Toggle](https://www.shadcn-vue.com/docs/components/toggle); style sudah memakai token UNU.
