<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Popover

A small panel that opens next to a button. It can hold a short form.

<Demo center>
<UiPopover>
  <UiPopoverTrigger as-child><UiButton variant="outline">Atur kuota</UiButton></UiPopoverTrigger>
  <UiPopoverContent class="w-72">
    <div class="grid gap-3">
      <p class="text-sm font-medium">Kuota kelas</p>
      <div class="grid gap-2"><UiLabel for="kuota">Maksimal mahasiswa</UiLabel><UiInput id="kuota" type="number" model-value="40" /></div>
    </div>
  </UiPopoverContent>
</UiPopover>
</Demo>

```vue
<UiPopover>
  <UiPopoverTrigger as-child><UiButton variant="outline">Atur kuota</UiButton></UiPopoverTrigger>
  <UiPopoverContent class="w-72">
    <div class="grid gap-3">
      <p class="text-sm font-medium">Kuota kelas</p>
      <div class="grid gap-2"><UiLabel for="kuota">Maksimal mahasiswa</UiLabel><UiInput id="kuota" type="number" model-value="40" /></div>
    </div>
  </UiPopoverContent>
</UiPopover>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Popover, PopoverContent, PopoverTrigger } from '@unuy/vue/popover'
```

Components: `UiPopover`, `UiPopoverAnchor`, `UiPopoverContent`, `UiPopoverTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Popover](https://www.shadcn-vue.com/docs/components/popover); styles already use the UNU tokens.
