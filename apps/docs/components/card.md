<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Card

A content container with a header, body and footer.

<Demo>
<UiCard class="w-full max-w-sm">
  <UiCardHeader>
    <UiCardTitle>Pembayaran UKT</UiCardTitle>
    <UiCardDescription>Semester Ganjil 2025/2026</UiCardDescription>
  </UiCardHeader>
  <UiCardContent><p class="text-2xl font-semibold">Rp 4.500.000</p></UiCardContent>
  <UiCardFooter class="gap-2"><UiButton class="flex-1">Bayar</UiButton><UiButton variant="outline">Rincian</UiButton></UiCardFooter>
</UiCard>
</Demo>

```vue
<UiCard class="w-full max-w-sm">
  <UiCardHeader>
    <UiCardTitle>Pembayaran UKT</UiCardTitle>
    <UiCardDescription>Semester Ganjil 2025/2026</UiCardDescription>
  </UiCardHeader>
  <UiCardContent><p class="text-2xl font-semibold">Rp 4.500.000</p></UiCardContent>
  <UiCardFooter class="gap-2"><UiButton class="flex-1">Bayar</UiButton><UiButton variant="outline">Rincian</UiButton></UiCardFooter>
</UiCard>
```

Key numbers on a dashboard: [`StatCard`](./stat-card).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@unuy/vue/card'
```

Components: `UiCard`, `UiCardAction`, `UiCardContent`, `UiCardDescription`, `UiCardFooter`, `UiCardHeader`, `UiCardTitle`

The full API (props, events, slots) is the same as [shadcn-vue Card](https://www.shadcn-vue.com/docs/components/card); styles already use the UNU tokens.
