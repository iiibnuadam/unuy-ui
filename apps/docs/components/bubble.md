<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Bubble

A chat bubble. Variants: `default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`.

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

A ready-made chat widget: [`ChatWidget`](./chat-widget).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Bubble, BubbleContent, BubbleGroup } from '@unuy/vue/bubble'
```

Components: `UiBubble`, `UiBubbleContent`, `UiBubbleGroup`, `UiBubbleReactions`

The full API (props, events, slots) is the same as [shadcn-vue Bubble](https://www.shadcn-vue.com/docs/components/bubble); styles already use the UNU tokens.
