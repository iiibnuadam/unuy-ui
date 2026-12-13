<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Context Menu

A right-click menu.

<Demo>
<UiContextMenu>
  <UiContextMenuTrigger class="text-muted-foreground flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm">Klik kanan di sini</UiContextMenuTrigger>
  <UiContextMenuContent class="w-48">
    <UiContextMenuItem>Buka<UiContextMenuShortcut>↵</UiContextMenuShortcut></UiContextMenuItem>
    <UiContextMenuItem>Ganti nama</UiContextMenuItem>
    <UiContextMenuSeparator />
    <UiContextMenuItem variant="destructive">Hapus</UiContextMenuItem>
  </UiContextMenuContent>
</UiContextMenu>
</Demo>

```vue
<UiContextMenu>
  <UiContextMenuTrigger class="text-muted-foreground flex h-32 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm">Klik kanan di sini</UiContextMenuTrigger>
  <UiContextMenuContent class="w-48">
    <UiContextMenuItem>Buka<UiContextMenuShortcut>↵</UiContextMenuShortcut></UiContextMenuItem>
    <UiContextMenuItem>Ganti nama</UiContextMenuItem>
    <UiContextMenuSeparator />
    <UiContextMenuItem variant="destructive">Hapus</UiContextMenuItem>
  </UiContextMenuContent>
</UiContextMenu>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from '@unuy/vue/context-menu'
```

Components: `UiContextMenu`, `UiContextMenuCheckboxItem`, `UiContextMenuContent`, `UiContextMenuGroup`, `UiContextMenuItem`, `UiContextMenuLabel`, `UiContextMenuRadioGroup`, `UiContextMenuRadioItem`, `UiContextMenuSeparator`, `UiContextMenuShortcut`, `UiContextMenuSub`, `UiContextMenuSubContent`, `UiContextMenuSubTrigger`, `UiContextMenuTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Context Menu](https://www.shadcn-vue.com/docs/components/context-menu); styles already use the UNU tokens.
