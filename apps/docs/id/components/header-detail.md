# Header Detail

Banner di halaman detail (satu-satunya tempat gradien dipakai di aplikasi).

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

Props: `title`, `subtitle`, `back` (emit `back`). Slot: `badges`, `actions`, default.
