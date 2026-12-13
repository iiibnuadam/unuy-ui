# Schedule

A weekly class timetable: an hour × day grid from `md` screens up, an agenda list per day on phones. Try **Mobile** in the demo.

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

| Prop | Type | Default |
|---|---|---|
| `events` | `{ id, day, start, end, title, subtitle?, room?, tone? }[]`. `day` = index in `days`, times `'HH:MM'` | required |
| `days` | `string[]` | Senin–Sabtu (Mon–Sat) |
| `start-hour` / `end-hour` | `number` | `7` / `17` |
| `hour-height` | px per hour in the grid | `56` |
| `empty-text` | text when empty | `Tidak ada jadwal.` |

`@select(event)` fires when an entry is clicked.
