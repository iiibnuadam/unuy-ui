<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Chart

A chart container (unovis) that reads its colors from the `--chart-1` … `--chart-5` tokens. Needs the `@unovis/ts` and `@unovis/vue` peers.

<script setup>
import { VisAxis, VisGroupedBar, VisXYContainer } from '@unovis/vue'
const data = [{ bulan: 'Jan', daftar: 120 }, { bulan: 'Feb', daftar: 210 }, { bulan: 'Mar', daftar: 340 }, { bulan: 'Apr', daftar: 290 }, { bulan: 'Mei', daftar: 410 }]
const config = { daftar: { label: 'Pendaftar', color: 'var(--chart-1)' } }
</script>

<Demo>
<ClientOnly>
<UiChartContainer :config="config" class="h-64 w-full max-w-xl">
  <VisXYContainer :data="data">
    <VisGroupedBar :x="(_, i) => i" :y="d => d.daftar" color="var(--chart-1)" :rounded-corners="4" />
    <VisAxis type="x" :tick-format="i => data[i]?.bulan" />
    <VisAxis type="y" />
  </VisXYContainer>
</UiChartContainer>
</ClientOnly>
</Demo>

```vue
<script setup lang="ts">
import { VisAxis, VisGroupedBar, VisXYContainer } from '@unovis/vue'
const data = [{ bulan: 'Jan', daftar: 120 }, { bulan: 'Feb', daftar: 210 }, { bulan: 'Mar', daftar: 340 }, { bulan: 'Apr', daftar: 290 }, { bulan: 'Mei', daftar: 410 }]
const config = { daftar: { label: 'Pendaftar', color: 'var(--chart-1)' } }
</script>

<template>
<ClientOnly>
<UiChartContainer :config="config" class="h-64 w-full max-w-xl">
  <VisXYContainer :data="data">
    <VisGroupedBar :x="(_, i) => i" :y="d => d.daftar" color="var(--chart-1)" :rounded-corners="4" />
    <VisAxis type="x" :tick-format="i => data[i]?.bulan" />
    <VisAxis type="y" />
  </VisXYContainer>
</UiChartContainer>
</ClientOnly>
</template>
```

In Nuxt/SSR wrap charts in `<ClientOnly>` (unovis needs `window`).

```sh
pnpm add @unovis/ts @unovis/vue
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { ChartContainer } from '@unuy/vue/chart'
```

Components: `UiChartContainer`, `UiChartLegendContent`, `UiChartTooltipContent`

The full API (props, events, slots) is the same as [shadcn-vue Chart](https://www.shadcn-vue.com/docs/components/chart); styles already use the UNU tokens.
