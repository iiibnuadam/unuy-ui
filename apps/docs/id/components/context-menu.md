<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Context Menu

Menu klik kanan.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from '@unuy/vue/context-menu'
```

Komponen: `UiContextMenu`, `UiContextMenuCheckboxItem`, `UiContextMenuContent`, `UiContextMenuGroup`, `UiContextMenuItem`, `UiContextMenuLabel`, `UiContextMenuRadioGroup`, `UiContextMenuRadioItem`, `UiContextMenuSeparator`, `UiContextMenuShortcut`, `UiContextMenuSub`, `UiContextMenuSubContent`, `UiContextMenuSubTrigger`, `UiContextMenuTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Context Menu](https://www.shadcn-vue.com/docs/components/context-menu); style sudah memakai token UNU.
