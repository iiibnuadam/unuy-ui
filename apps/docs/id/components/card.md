<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Card

Wadah konten dengan header, isi, dan footer.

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

Angka ringkas di dashboard: [`StatCard`](./stat-card).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@unuy/vue/card'
```

Komponen: `UiCard`, `UiCardAction`, `UiCardContent`, `UiCardDescription`, `UiCardFooter`, `UiCardHeader`, `UiCardTitle`

API lengkap (props, events, slots) sama dengan [shadcn-vue Card](https://www.shadcn-vue.com/docs/components/card); style sudah memakai token UNU.
