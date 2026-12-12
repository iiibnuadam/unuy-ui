<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Popover

Panel kecil yang muncul di dekat tombol. Bisa berisi form singkat.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Popover, PopoverContent, PopoverTrigger } from '@unuy/vue/popover'
```

Komponen: `UiPopover`, `UiPopoverAnchor`, `UiPopoverContent`, `UiPopoverTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Popover](https://www.shadcn-vue.com/docs/components/popover); style sudah memakai token UNU.
