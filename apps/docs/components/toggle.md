<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Toggle

A two-state (on/off) button.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Toggle } from '@unuy/vue/toggle'
```

Components: `UiToggle`

The full API (props, events, slots) is the same as [shadcn-vue Toggle](https://www.shadcn-vue.com/docs/components/toggle); styles already use the UNU tokens.
