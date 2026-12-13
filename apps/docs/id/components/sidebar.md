<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sidebar

Primitif sidebar (collapsible, mobile sheet, rail). Untuk layout aplikasi lengkap pakai block [`AppShell`](/id/blocks/app-shell) yang sudah menyusunnya.

<script setup>
import { Home, Users } from '@lucide/vue'
</script>

<Demo>
<UiSidebarProvider class="min-h-0 h-80 overflow-hidden rounded-lg border">
  <UiSidebar collapsible="none" class="border-r">
    <UiSidebarHeader>SIAKAD</UiSidebarHeader>
    <UiSidebarContent>
      <UiSidebarGroup>
        <UiSidebarGroupLabel>Menu</UiSidebarGroupLabel>
        <UiSidebarMenu>
          <UiSidebarMenuItem><UiSidebarMenuButton is-active><Home /> Dashboard</UiSidebarMenuButton></UiSidebarMenuItem>
          <UiSidebarMenuItem><UiSidebarMenuButton><Users /> Mahasiswa</UiSidebarMenuButton></UiSidebarMenuItem>
        </UiSidebarMenu>
      </UiSidebarGroup>
    </UiSidebarContent>
  </UiSidebar>
  <UiSidebarInset>
    <header class="flex h-14 items-center border-b px-4"><UiSidebarTrigger /></header>
    <main class="text-muted-foreground p-4 text-sm">Konten halaman</main>
  </UiSidebarInset>
</UiSidebarProvider>
</Demo>

```vue
<script setup lang="ts">
import { Home, Users } from '@lucide/vue'
</script>

<template>
<UiSidebarProvider class="min-h-0 h-80 overflow-hidden rounded-lg border">
  <UiSidebar collapsible="none" class="border-r">
    <UiSidebarHeader>SIAKAD</UiSidebarHeader>
    <UiSidebarContent>
      <UiSidebarGroup>
        <UiSidebarGroupLabel>Menu</UiSidebarGroupLabel>
        <UiSidebarMenu>
          <UiSidebarMenuItem><UiSidebarMenuButton is-active><Home /> Dashboard</UiSidebarMenuButton></UiSidebarMenuItem>
          <UiSidebarMenuItem><UiSidebarMenuButton><Users /> Mahasiswa</UiSidebarMenuButton></UiSidebarMenuItem>
        </UiSidebarMenu>
      </UiSidebarGroup>
    </UiSidebarContent>
  </UiSidebar>
  <UiSidebarInset>
    <header class="flex h-14 items-center border-b px-4"><UiSidebarTrigger /></header>
    <main class="text-muted-foreground p-4 text-sm">Konten halaman</main>
  </UiSidebarInset>
</UiSidebarProvider>
</template>
```

Demo memakai `collapsible="none"` supaya muat di kotak. Di aplikasi pakai `collapsible="icon"` (bisa diciutkan ke ikon, `<UiSidebarRail />` untuk drag) atau `"offcanvas"`.

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from '@unuy/vue/sidebar'
```

Komponen: `UiSidebar`, `UiSidebarContent`, `UiSidebarFooter`, `UiSidebarGroup`, `UiSidebarGroupAction`, `UiSidebarGroupContent`, `UiSidebarGroupLabel`, `UiSidebarHeader`, `UiSidebarInput`, `UiSidebarInset`, `UiSidebarMenu`, `UiSidebarMenuAction`, `UiSidebarMenuBadge`, `UiSidebarMenuButton`, `UiSidebarMenuItem`, `UiSidebarMenuSkeleton`, `UiSidebarMenuSub`, `UiSidebarMenuSubButton`, `UiSidebarMenuSubItem`, `UiSidebarProvider`, `UiSidebarRail`, `UiSidebarSeparator`, `UiSidebarTrigger` · composable: `useSidebar`

API lengkap (props, events, slots) sama dengan [shadcn-vue Sidebar](https://www.shadcn-vue.com/docs/components/sidebar); style sudah memakai token UNU.
