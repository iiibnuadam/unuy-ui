# Rating

Penilaian bintang atau hati. Memakai radio native, jadi bisa dipakai di form dan dengan keyboard (panah kiri/kanan).

<script setup>
import { ref } from 'vue'
import { ThumbsUp } from '@lucide/vue'
const stars = ref(3)
const hearts = ref(4)
</script>

<Demo center>
  <div class="flex flex-col items-center gap-3">
    <UiRating v-model="stars" clearable />
    <UiRating v-model="hearts" icon="heart" size="lg" />
    <UiRating :model-value="4" readonly size="sm" />
    <UiRating :model-value="2" :icon="ThumbsUp" :max="3" disabled />
    <span class="text-muted-foreground text-sm">nilai: {{ stars }}</span>
  </div>
</Demo>

```vue
<UiRating v-model="nilai" clearable />
<UiRating :model-value="4.0" readonly size="sm" />
```

| Prop | Tipe | Default |
|---|---|---|
| `v-model` | `number` (0 = belum dinilai) | `0` |
| `max` | `number` | `5` |
| `icon` | `'star' \| 'heart' \| Component` | `'star'` |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` |
| `readonly` / `disabled` | `boolean` | `false` |
| `clearable` | `boolean` — klik nilai yang sama untuk reset ke 0 | `false` |
| `name` | `string` — nama field form | otomatis |
| `label` | `string` — label aksesibel grup | `'Rating'` |
