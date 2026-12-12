<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Bubble

Gelembung chat. Varian: `default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`.

<Demo>
<UiBubbleGroup class="w-full max-w-md">
  <UiBubble variant="muted"><UiBubbleContent>Halo, jadwal KRS kapan dibuka?</UiBubbleContent></UiBubble>
  <UiBubble align="end"><UiBubbleContent>Mulai Senin, 4 Agustus pukul 08.00.</UiBubbleContent></UiBubble>
  <UiBubble variant="tinted"><UiBubbleContent>Terima kasih!</UiBubbleContent></UiBubble>
</UiBubbleGroup>
</Demo>

```vue
<UiBubbleGroup class="w-full max-w-md">
  <UiBubble variant="muted"><UiBubbleContent>Halo, jadwal KRS kapan dibuka?</UiBubbleContent></UiBubble>
  <UiBubble align="end"><UiBubbleContent>Mulai Senin, 4 Agustus pukul 08.00.</UiBubbleContent></UiBubble>
  <UiBubble variant="tinted"><UiBubbleContent>Terima kasih!</UiBubbleContent></UiBubble>
</UiBubbleGroup>
```

Widget chat siap pakai: [`ChatWidget`](./chat-widget).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Bubble, BubbleContent, BubbleGroup } from '@unuy/vue/bubble'
```

Komponen: `UiBubble`, `UiBubbleContent`, `UiBubbleGroup`, `UiBubbleReactions`

API lengkap (props, events, slots) sama dengan [shadcn-vue Bubble](https://www.shadcn-vue.com/docs/components/bubble); style sudah memakai token UNU.
