# Rating

A star or heart rating. It uses native radios, so it works in forms and with the keyboard (left/right arrows).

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
    <span class="text-muted-foreground text-sm">value: {{ stars }}</span>
  </div>
</Demo>

```vue
<UiRating v-model="nilai" clearable />
<UiRating :model-value="4.0" readonly size="sm" />
```

| Prop | Type | Default |
|---|---|---|
| `v-model` | `number` (0 = not rated yet) | `0` |
| `max` | `number` | `5` |
| `icon` | `'star' \| 'heart' \| Component` | `'star'` |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` |
| `readonly` / `disabled` | `boolean` | `false` |
| `clearable` | `boolean` — click the same value to reset to 0 | `false` |
| `name` | `string` — form field name | automatic |
| `label` | `string` — accessible group label | `'Rating'` |
