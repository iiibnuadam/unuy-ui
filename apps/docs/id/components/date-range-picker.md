# Date Range Picker

Rentang tanggal untuk filter (log aktivitas, laporan). Nilai `{ start, end }` dalam ISO `YYYY-MM-DD`.

<script setup>
import { ref } from 'vue'
const range = ref({ start: '2026-01-01', end: '2026-01-31' })
const empty = ref({ start: null, end: null })
</script>

<Demo>
  <UiDateRangePicker v-model="range" />
  <UiDateRangePicker v-model="empty" :months="1" />
  <span class="text-muted-foreground self-center text-xs">{{ range }}</span>
</Demo>

```vue
<UiDateRangePicker v-model="periode" />
```

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `{ start: string \| null, end: string \| null }` | kosong |
| `placeholder` | `string` | `'Pilih rentang tanggal'` |
| `locale` | `string` | `'id-ID'` |
| `min` / `max` | `string` (ISO) | — |
| `months` | `1 \| 2` | `2` |
| `clearable` | `boolean` | `true` |
| `disabled` / `invalid` | `boolean` | `false` |
| `id` | `string` | — |
