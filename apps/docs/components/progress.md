<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Progress

Bilah progres.

<Demo>
<div class="w-full max-w-sm space-y-2">
  <div class="flex justify-between text-sm"><span>Kelengkapan berkas</span><span class="text-muted-foreground">66%</span></div>
  <UiProgress :model-value="66" />
</div>
</Demo>

```vue
<div class="w-full max-w-sm space-y-2">
  <div class="flex justify-between text-sm"><span>Kelengkapan berkas</span><span class="text-muted-foreground">66%</span></div>
  <UiProgress :model-value="66" />
</div>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Progress } from '@unuy/vue/progress'
```

Komponen: `UiProgress`

API lengkap (props, events, slots) sama dengan [shadcn-vue Progress](https://www.shadcn-vue.com/docs/components/progress); style sudah memakai token UNU.
