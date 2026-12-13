<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Scroll Area

A scroll area with the same scrollbar in every browser.

<Demo>
<UiScrollArea class="h-48 w-56 rounded-md border">
  <div class="p-4">
    <p class="mb-3 text-sm font-medium">Mata kuliah</p>
    <p v-for="n in 20" :key="n" class="border-b py-1.5 text-sm">Mata kuliah {{ n }}</p>
  </div>
</UiScrollArea>
</Demo>

```vue
<UiScrollArea class="h-48 w-56 rounded-md border">
  <div class="p-4">
    <p class="mb-3 text-sm font-medium">Mata kuliah</p>
    <p v-for="n in 20" :key="n" class="border-b py-1.5 text-sm">Mata kuliah {{ n }}</p>
  </div>
</UiScrollArea>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { ScrollArea } from '@unuy/vue/scroll-area'
```

Components: `UiScrollArea`, `UiScrollBar`

The full API (props, events, slots) is the same as [shadcn-vue Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area); styles already use the UNU tokens.
