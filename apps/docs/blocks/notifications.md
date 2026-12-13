# Notifications

Lonceng notifikasi di navbar (popover) dan daftar notifikasi untuk halaman atau kartu. Klik lonceng di kanan atas demo.

<Demo src="/preview/home" :height="760" />

```vue
<script setup lang="ts">
const items = ref<NotificationItem[]>([
  { id: 1, title: 'Tagihan UKT terbit', description: 'Bayar sebelum 30 Agustus.', time: '5 menit lalu', icon: CreditCard, tone: 'warning' },
  { id: 2, title: 'Biodata terverifikasi', time: '1 jam lalu', tone: 'success', read: true },
])
const read = (id?: number) => items.value.forEach(n => { if (id === undefined || n.id === id) n.read = true })
</script>

<template>
  <UiAppShell v-bind="shell">
    <template #navbar-actions>
      <UiNotificationBell :items="items" @select="read($event.id)" @mark-all-read="read()" />
    </template>
  </UiAppShell>
</template>
```

| Komponen | Props / event |
|---|---|
| `NotificationBell` | `items`, `title`, `empty-text`, `v-model:open`; `@select(item)`, `@mark-all-read`; slot `footer` (mis. link "Lihat semua") |
| `NotificationList` | `items: { id, title, description?, time, read?, icon?, tone? }[]`, `title`, `empty-text`, `hide-filter`; event dan slot sama. `tone`: `default`, `success`, `warning`, `info`, `destructive` |

`time` sudah berupa teks ("5 menit lalu"); format di sisi aplikasi. Status baca disimpan di data Anda: komponen hanya memancarkan event.
