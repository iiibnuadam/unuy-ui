<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Chart

Wadah grafik (unovis) yang membaca warna dari token `--chart-1` … `--chart-5`. Butuh peer `@unovis/ts` dan `@unovis/vue`.

```vue
<script setup lang="ts">
import { VisAxis, VisGroupedBar, VisXYContainer } from '@unovis/vue'
const data = [{ bulan: 'Jan', daftar: 120 }, { bulan: 'Feb', daftar: 210 }, { bulan: 'Mar', daftar: 340 }]
const config = { daftar: { label: 'Pendaftar', color: 'var(--chart-1)' } }
</script>

<template>
<UiChartContainer :config="config" class="h-64">
  <VisXYContainer :data="data">
    <VisGroupedBar :x="(_, i) => i" :y="d => d.daftar" color="var(--chart-1)" :rounded-corners="4" />
    <VisAxis type="x" :tick-format="i => data[i]?.bulan" />
    <VisAxis type="y" />
  </VisXYContainer>
</UiChartContainer>
</template>
```

```sh
pnpm add @unovis/ts @unovis/vue
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { ChartContainer } from '@unuy/vue/chart'
```

Komponen: `UiChartContainer`, `UiChartLegendContent`, `UiChartTooltipContent`

API lengkap (props, events, slots) sama dengan [shadcn-vue Chart](https://www.shadcn-vue.com/docs/components/chart); style sudah memakai token UNU.
