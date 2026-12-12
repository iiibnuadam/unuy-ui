<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Sidebar

Primitif sidebar (collapsible, mobile sheet, rail). Untuk layout aplikasi lengkap pakai block [`AppShell`](/blocks/app-shell) yang sudah menyusunnya.

```vue
<script setup lang="ts">
import { Home, Users } from '@lucide/vue'
</script>

<template>
<UiSidebarProvider>
  <UiSidebar collapsible="icon">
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
    <UiSidebarRail />
  </UiSidebar>
  <UiSidebarInset>
    <header class="flex h-14 items-center border-b px-4"><UiSidebarTrigger /></header>
    <main class="p-4"><slot /></main>
  </UiSidebarInset>
</UiSidebarProvider>
</template>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger } from '@unuy/vue/sidebar'
```

Komponen: `UiSidebar`, `UiSidebarContent`, `UiSidebarFooter`, `UiSidebarGroup`, `UiSidebarGroupAction`, `UiSidebarGroupContent`, `UiSidebarGroupLabel`, `UiSidebarHeader`, `UiSidebarInput`, `UiSidebarInset`, `UiSidebarMenu`, `UiSidebarMenuAction`, `UiSidebarMenuBadge`, `UiSidebarMenuButton`, `UiSidebarMenuItem`, `UiSidebarMenuSkeleton`, `UiSidebarMenuSub`, `UiSidebarMenuSubButton`, `UiSidebarMenuSubItem`, `UiSidebarProvider`, `UiSidebarRail`, `UiSidebarSeparator`, `UiSidebarTrigger` · composable: `useSidebar`

API lengkap (props, events, slots) sama dengan [shadcn-vue Sidebar](https://www.shadcn-vue.com/docs/components/sidebar); style sudah memakai token UNU.
