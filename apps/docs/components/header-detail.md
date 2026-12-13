# Header Detail

The banner on a detail page (the only place an app uses a gradient).

<script setup>
import { Pencil } from '@lucide/vue'
</script>

<Demo>
  <UiHeaderDetail class="w-full" title="Kurikulum Merdeka 2024" subtitle="Program Studi Informatika · 144 SKS" back>
    <template #badges><UiBadge variant="secondary">Aktif</UiBadge></template>
    <template #actions><UiButton variant="secondary"><Pencil /> Ubah</UiButton></template>
  </UiHeaderDetail>
</Demo>

```vue
<UiHeaderDetail title="Kurikulum Merdeka 2024" subtitle="Program Studi Informatika · 144 SKS" back @back="$router.back()">
  <template #badges><UiBadge variant="secondary">Aktif</UiBadge></template>
  <template #actions><UiButton variant="secondary"><Pencil /> Ubah</UiButton></template>
</UiHeaderDetail>
```

Props: `title`, `subtitle`, `back` (emits `back`). Slots: `badges`, `actions`, default.
