<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Marker

Penanda di tengah aliran konten, misalnya pemisah tanggal di chat atau label "Pesan baru".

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Marker, MarkerContent, MarkerIcon } from '@unuy/vue/marker'
```

Komponen: `UiMarker`, `UiMarkerContent`, `UiMarkerIcon`

API lengkap (props, events, slots) sama dengan [shadcn-vue Marker](https://www.shadcn-vue.com/docs/components/marker); style sudah memakai token UNU.
