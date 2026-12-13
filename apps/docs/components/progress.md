<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Progress

A progress bar.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Progress } from '@unuy/vue/progress'
```

Components: `UiProgress`

The full API (props, events, slots) is the same as [shadcn-vue Progress](https://www.shadcn-vue.com/docs/components/progress); styles already use the UNU tokens.
