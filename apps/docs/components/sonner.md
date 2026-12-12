<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sonner

Notifikasi toast (vue-sonner). Pasang `<UiToaster />` sekali di `app.vue`, lalu panggil `toast()` di mana saja.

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

Nuxt: `import { toast } from '@unuy/vue/sonner'` atau auto-import `toast`. Bungkus `<UiToaster />` dengan `<ClientOnly>`.

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Toaster } from '@unuy/vue/sonner'
```

Komponen: `UiToaster` · composable: `toast`

API lengkap (props, events, slots) sama dengan [shadcn-vue Sonner](https://www.shadcn-vue.com/docs/components/sonner); style sudah memakai token UNU.
