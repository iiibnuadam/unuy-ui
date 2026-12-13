<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sonner

Toast notifications (vue-sonner). Mount `<UiToaster />` once in `app.vue`, then call `toast()` anywhere.

<script setup>
import { toast } from '@unuy/vue'
</script>

<Demo center>
<UiButton variant="outline" @click="toast.success('Data berhasil disimpan')">Sukses</UiButton>
<UiButton variant="outline" @click="toast.error('Gagal menyimpan', { description: 'Periksa koneksi internet.' })">Error</UiButton>
<UiButton variant="outline" @click="toast('Pengumuman baru', { action: { label: 'Lihat', onClick: () => {} } })">Dengan aksi</UiButton>
<UiToaster rich-colors />
</Demo>

```vue
<script setup lang="ts">
import { toast } from '@unuy/vue'
</script>

<template>
<UiButton variant="outline" @click="toast.success('Data berhasil disimpan')">Sukses</UiButton>
<UiButton variant="outline" @click="toast.error('Gagal menyimpan', { description: 'Periksa koneksi internet.' })">Error</UiButton>
<UiButton variant="outline" @click="toast('Pengumuman baru', { action: { label: 'Lihat', onClick: () => {} } })">Dengan aksi</UiButton>
<UiToaster rich-colors />
</template>
```

Nuxt: `import { toast } from '@unuy/vue/sonner'` or the auto-imported `toast`. Wrap `<UiToaster />` in `<ClientOnly>`.

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Toaster } from '@unuy/vue/sonner'
```

Components: `UiToaster` · composable: `toast`

The full API (props, events, slots) is the same as [shadcn-vue Sonner](https://www.shadcn-vue.com/docs/components/sonner); styles already use the UNU tokens.
