<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Scroll Area

Area scroll dengan scrollbar yang konsisten di semua browser.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { ScrollArea } from '@unuy/vue/scroll-area'
```

Komponen: `UiScrollArea`, `UiScrollBar`

API lengkap (props, events, slots) sama dengan [shadcn-vue Scroll Area](https://www.shadcn-vue.com/docs/components/scroll-area); style sudah memakai token UNU.
