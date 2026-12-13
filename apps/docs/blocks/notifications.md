# Notifications

A notification bell in the navbar (popover) and a notification list for a page or card. Click the bell at the top right of the demo.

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

| Component | Props / events |
|---|---|
| `NotificationBell` | `items`, `title`, `empty-text`, `v-model:open`; `@select(item)`, `@mark-all-read`; slot `footer` (e.g. a "See all" link) |
| `NotificationList` | `items: { id, title, description?, time, read?, icon?, tone? }[]`, `title`, `empty-text`, `hide-filter`; same events and slots. `tone`: `default`, `success`, `warning`, `info`, `destructive` |

`time` is already text ("5 menit lalu"); format it in the app. Read state lives in your data: the components only emit events.
