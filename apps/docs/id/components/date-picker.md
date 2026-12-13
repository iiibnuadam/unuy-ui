# Date Picker

Tombol + kalender dalam popover. `v-model` berupa string ISO `YYYY-MM-DD` — format yang dipakai API.

<script setup>
import { ref } from 'vue'
const d = ref('2026-08-17')
</script>

<Demo>
  <div class="w-64"><UiDatePicker v-model="d" /></div>
  <span class="text-muted-foreground self-center text-sm">{{ d }}</span>
</Demo>

```vue
<UiDatePicker v-model="startDate" min="2026-01-01" />
```

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `string \| null` (ISO) | `null` |
| `min` / `max` | `string` (ISO) | — |
| `locale` | `string` | `'id-ID'` |
| `placeholder` | `string` | `'Pilih tanggal'` |

Rentang tanggal: `RangeCalendar`. Waktu: `<UiInput type="time" />` (native, tidak perlu komponen).
