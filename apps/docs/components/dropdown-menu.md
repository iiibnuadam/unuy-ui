<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Dropdown Menu

A Preline-style dropdown menu: `rounded-lg` items, small uppercase section labels, a "Signed in as" header. For per-row table actions use [`RowActions`](./row-actions).

<script setup>
import { LogOut, Settings, User } from '@lucide/vue'
</script>

<Demo center>
<UiDropdownMenu>
  <UiDropdownMenuTrigger as-child><UiButton variant="outline">Akun</UiButton></UiDropdownMenuTrigger>
  <UiDropdownMenuContent class="w-60 p-0" align="start">
    <div class="bg-muted/60 rounded-t-lg border-b px-4 py-3">
      <p class="text-muted-foreground text-xs">Masuk sebagai</p>
      <p class="text-sm font-medium">ahmad@unu-jogja.ac.id</p>
    </div>
    <div class="p-1">
    <UiDropdownMenuLabel>Akun</UiDropdownMenuLabel>
    <UiDropdownMenuItem><User /> Profil</UiDropdownMenuItem>
    <UiDropdownMenuItem><Settings /> Pengaturan<UiDropdownMenuShortcut>⌘,</UiDropdownMenuShortcut></UiDropdownMenuItem>
    <UiDropdownMenuSeparator />
    <UiDropdownMenuItem variant="destructive"><LogOut /> Keluar</UiDropdownMenuItem>
    </div>
  </UiDropdownMenuContent>
</UiDropdownMenu>
</Demo>

```vue
<script setup lang="ts">
import { LogOut, Settings, User } from '@lucide/vue'
</script>

<template>
<UiDropdownMenu>
  <UiDropdownMenuTrigger as-child><UiButton variant="outline">Akun</UiButton></UiDropdownMenuTrigger>
  <UiDropdownMenuContent class="w-60 p-0" align="start">
    <div class="bg-muted/60 rounded-t-lg border-b px-4 py-3">
      <p class="text-muted-foreground text-xs">Masuk sebagai</p>
      <p class="text-sm font-medium">ahmad@unu-jogja.ac.id</p>
    </div>
    <div class="p-1">
    <UiDropdownMenuLabel>Akun</UiDropdownMenuLabel>
    <UiDropdownMenuItem><User /> Profil</UiDropdownMenuItem>
    <UiDropdownMenuItem><Settings /> Pengaturan<UiDropdownMenuShortcut>⌘,</UiDropdownMenuShortcut></UiDropdownMenuItem>
    <UiDropdownMenuSeparator />
    <UiDropdownMenuItem variant="destructive"><LogOut /> Keluar</UiDropdownMenuItem>
    </div>
  </UiDropdownMenuContent>
</UiDropdownMenu>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from '@unuy/vue/dropdown-menu'
```

Components: `UiDropdownMenu`, `UiDropdownMenuCheckboxItem`, `UiDropdownMenuContent`, `UiDropdownMenuGroup`, `UiDropdownMenuItem`, `UiDropdownMenuLabel`, `UiDropdownMenuRadioGroup`, `UiDropdownMenuRadioItem`, `UiDropdownMenuSeparator`, `UiDropdownMenuShortcut`, `UiDropdownMenuSub`, `UiDropdownMenuSubContent`, `UiDropdownMenuSubTrigger`, `UiDropdownMenuTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Dropdown Menu](https://www.shadcn-vue.com/docs/components/dropdown-menu); styles already use the UNU tokens.
