# Date Picker

A button plus a calendar in a popover. `v-model` is an ISO `YYYY-MM-DD` string, the format APIs use.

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

| Prop | Type | Default |
|---|---|---|
| `v-model` | `string \| null` (ISO) | `null` |
| `min` / `max` | `string` (ISO) | — |
| `locale` | `string` | `'id-ID'` |
| `placeholder` | `string` | `'Pilih tanggal'` |

Date range: [`DateRangePicker`](./date-range-picker). Time: `<UiInput type="time" />` (native, no component needed).
