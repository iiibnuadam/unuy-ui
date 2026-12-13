# Timeline

A list of events in order: activity logs, status history, change trails.

<script setup>
import { Rocket } from '@lucide/vue'
const items = [
  { date: '13 Des 2026', title: 'Berita "Wisuda Periode II" dipublikasikan', description: 'Tampil di beranda Fakultas Ekonomi.', user: { name: 'Sato Rahardyanto' }, tone: 'primary' },
  { date: '13 Des 2026', title: 'Rilis Website Builder v1.2', icon: Rocket, user: { name: 'Tim TI' } },
  { date: '12 Des 2026', title: 'Pengguna baru ditambahkan', description: 'Aisyah Putri sebagai Editor.', marker: 'A' },
  { date: '12 Des 2026', title: 'Konfigurasi domain diubah', tone: 'warning' },
]
const timed = items.map((it, i) => ({ ...it, date: undefined, time: ['12.05', '11.40', '09.12', '08.30'][i] }))
</script>

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiTimeline :items="items">
      <template #footer><UiButton variant="link" size="xs" class="px-0">Tampilkan yang lebih lama</UiButton></template>
    </UiTimeline>
    <UiTimeline :items="timed" />
  </div>
</Demo>

```vue
<UiTimeline :items="logs">
  <template #footer><UiButton variant="link" size="xs" @click="loadMore">Tampilkan yang lebih lama</UiButton></template>
</UiTimeline>
```

`TimelineItem`:

| Field | Type | Description |
|---|---|---|
| `title` | `string` | required |
| `description` | `string` | — |
| `date` | `string` | group heading; consecutive items with the same date share one heading |
| `time` | `string` | time column on the left (the "with time" layout) |
| `icon` | `Component` | marker icon |
| `marker` | `string` | letter in the circle when there is no icon |
| `user` | `{ name, avatar? }` | who did it |
| `tone` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'destructive'` | dot color |

Slots: `item` (`{ item }`) for custom content, `marker` (`{ item }`), `footer`.
