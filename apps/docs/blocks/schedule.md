# Schedule

Jadwal kuliah mingguan: grid jam × hari di layar `md` ke atas, daftar agenda per hari di ponsel. Coba mode **Mobile** di demo.

<Demo src="/preview/schedule" :height="820" />

```vue
<script setup lang="ts">
import type { ScheduleEvent } from '@unuy/vue/blocks/schedule'

const events: ScheduleEvent[] = [
  { id: 1, day: 0, start: '07:30', end: '09:10', title: 'Algoritma & Struktur Data', subtitle: 'Dr. Ahmad Fauzi', room: 'R. 3.02' },
  { id: 2, day: 2, start: '13:00', end: '14:40', title: 'Basis Data', room: 'Lab 2', tone: 'info' },
]
</script>

<template>
  <UiWeeklySchedule :events="events" @select="open($event)" />
</template>
```

| Prop | Tipe | Default |
|---|---|---|
| `events` | `{ id, day, start, end, title, subtitle?, room?, tone? }[]`. `day` = indeks di `days`, jam `'HH:MM'` | wajib |
| `days` | `string[]` | Senin–Sabtu |
| `start-hour` / `end-hour` | `number` | `7` / `17` |
| `hour-height` | px per jam di grid | `56` |
| `empty-text` | teks saat kosong | `Tidak ada jadwal.` |

Event `@select(event)` saat jadwal diklik.
