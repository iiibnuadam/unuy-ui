<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sidebar

Sidebar primitives (collapsible, mobile sheet, rail). For a full app layout use the [`AppShell`](/blocks/app-shell) block, which already puts them together.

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

The demo uses `collapsible="none"` so it fits the box. In an app use `collapsible="icon"` (collapses to icons, `<UiSidebarRail />` to drag) or `"offcanvas"`.

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from '@unuy/vue/sidebar'
```

Components: `UiSidebar`, `UiSidebarContent`, `UiSidebarFooter`, `UiSidebarGroup`, `UiSidebarGroupAction`, `UiSidebarGroupContent`, `UiSidebarGroupLabel`, `UiSidebarHeader`, `UiSidebarInput`, `UiSidebarInset`, `UiSidebarMenu`, `UiSidebarMenuAction`, `UiSidebarMenuBadge`, `UiSidebarMenuButton`, `UiSidebarMenuItem`, `UiSidebarMenuSkeleton`, `UiSidebarMenuSub`, `UiSidebarMenuSubButton`, `UiSidebarMenuSubItem`, `UiSidebarProvider`, `UiSidebarRail`, `UiSidebarSeparator`, `UiSidebarTrigger` · composable: `useSidebar`

The full API (props, events, slots) is the same as [shadcn-vue Sidebar](https://www.shadcn-vue.com/docs/components/sidebar); styles already use the UNU tokens.
