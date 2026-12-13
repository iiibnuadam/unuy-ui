<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Resizable

Panels whose size can be dragged.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@unuy/vue/resizable'
```

Components: `UiResizableHandle`, `UiResizablePanel`, `UiResizablePanelGroup`

The full API (props, events, slots) is the same as [shadcn-vue Resizable](https://www.shadcn-vue.com/docs/components/resizable); styles already use the UNU tokens.
