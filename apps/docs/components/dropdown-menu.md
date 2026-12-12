<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Dropdown Menu

Menu tarik-turun gaya Preline: item `rounded-lg`, label seksi huruf kapital kecil, header "Masuk sebagai". Untuk aksi per baris tabel pakai [`RowActions`](./row-actions).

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from '@unuy/vue/dropdown-menu'
```

Komponen: `UiDropdownMenu`, `UiDropdownMenuCheckboxItem`, `UiDropdownMenuContent`, `UiDropdownMenuGroup`, `UiDropdownMenuItem`, `UiDropdownMenuLabel`, `UiDropdownMenuRadioGroup`, `UiDropdownMenuRadioItem`, `UiDropdownMenuSeparator`, `UiDropdownMenuShortcut`, `UiDropdownMenuSub`, `UiDropdownMenuSubContent`, `UiDropdownMenuSubTrigger`, `UiDropdownMenuTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Dropdown Menu](https://www.shadcn-vue.com/docs/components/dropdown-menu); style sudah memakai token UNU.
