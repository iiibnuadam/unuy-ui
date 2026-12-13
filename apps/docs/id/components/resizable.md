<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Resizable

Panel yang ukurannya bisa digeser.

<Demo>
<UiResizablePanelGroup direction="horizontal" class="min-h-40 w-full max-w-lg rounded-lg border">
  <UiResizablePanel :default-size="35"><div class="flex h-full items-center justify-center p-4 text-sm">Daftar</div></UiResizablePanel>
  <UiResizableHandle with-handle />
  <UiResizablePanel :default-size="65"><div class="flex h-full items-center justify-center p-4 text-sm">Detail</div></UiResizablePanel>
</UiResizablePanelGroup>
</Demo>

```vue
<UiResizablePanelGroup direction="horizontal" class="min-h-40 w-full max-w-lg rounded-lg border">
  <UiResizablePanel :default-size="35"><div class="flex h-full items-center justify-center p-4 text-sm">Daftar</div></UiResizablePanel>
  <UiResizableHandle with-handle />
  <UiResizablePanel :default-size="65"><div class="flex h-full items-center justify-center p-4 text-sm">Detail</div></UiResizablePanel>
</UiResizablePanelGroup>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@unuy/vue/resizable'
```

Komponen: `UiResizableHandle`, `UiResizablePanel`, `UiResizablePanelGroup`

API lengkap (props, events, slots) sama dengan [shadcn-vue Resizable](https://www.shadcn-vue.com/docs/components/resizable); style sudah memakai token UNU.
