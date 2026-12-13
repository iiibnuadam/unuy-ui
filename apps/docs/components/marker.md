<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Marker

A marker inside a content flow, such as a date divider in a chat or a "New messages" label.

<script setup>
import { Sparkles } from '@lucide/vue'
</script>

<Demo>
<div class="w-full max-w-md space-y-4">
  <UiMarker variant="separator"><UiMarkerContent>Hari ini</UiMarkerContent></UiMarker>
  <UiMarker><UiMarkerIcon><Sparkles /></UiMarkerIcon><UiMarkerContent>Ringkasan dibuat otomatis</UiMarkerContent></UiMarker>
  <UiMarker variant="border"><UiMarkerContent>Riwayat</UiMarkerContent></UiMarker>
</div>
</Demo>

```vue
<script setup lang="ts">
import { Sparkles } from '@lucide/vue'
</script>

<template>
<div class="w-full max-w-md space-y-4">
  <UiMarker variant="separator"><UiMarkerContent>Hari ini</UiMarkerContent></UiMarker>
  <UiMarker><UiMarkerIcon><Sparkles /></UiMarkerIcon><UiMarkerContent>Ringkasan dibuat otomatis</UiMarkerContent></UiMarker>
  <UiMarker variant="border"><UiMarkerContent>Riwayat</UiMarkerContent></UiMarker>
</div>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Marker, MarkerContent, MarkerIcon } from '@unuy/vue/marker'
```

Components: `UiMarker`, `UiMarkerContent`, `UiMarkerIcon`

The full API (props, events, slots) is the same as [shadcn-vue Marker](https://www.shadcn-vue.com/docs/components/marker); styles already use the UNU tokens.
