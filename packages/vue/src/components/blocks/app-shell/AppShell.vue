<script setup lang="ts">
import type { CommandPaletteGroup } from "@/components/ui/command-palette"
import type { BreadcrumbEntry, LinkComponent, NavGroup, ShellUser } from "./types"
import { computed, ref } from "vue"
import { CommandPalette } from "@/components/ui/command-palette"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import AppBreadcrumb from "./AppBreadcrumb.vue"
import AppNavbar from "./AppNavbar.vue"
import AppSidebar from "./AppSidebar.vue"

const props = withDefaults(defineProps<{
  nav: NavGroup[]
  /** Current route path, used for active menu state. In Nuxt: `useRoute().path`. */
  currentPath: string
  appName: string
  appSubtitle?: string
  logoSrc?: string
  breadcrumbs?: BreadcrumbEntry[]
  /** Breadcrumb separator: `slash` (default) or `chevron`. */
  breadcrumbSeparator?: "slash" | "chevron"
  user?: ShellUser
  /** `NuxtLink` / `RouterLink`. Default: plain <a>. */
  link?: LinkComponent
  /** Extra command palette groups (e.g. quick actions). Menu items are added automatically. */
  commands?: CommandPaletteGroup[]
  /** Called when a menu item is chosen in the command palette. In Nuxt: `navigateTo`. */
  navigate?: (to: string) => void
}>(), { link: "a", commands: () => [] })

defineEmits<{ logout: [], changeRole: [role: string], changeModule: [] }>()

const paletteOpen = ref(false)

const paletteGroups = computed<CommandPaletteGroup[]>(() => [
  ...props.commands,
  {
    heading: "Menu",
    items: props.nav.flatMap(g => g.items.flatMap(i => i.children ?? [i]))
      .filter(i => i.to)
      .map(i => ({ label: i.title, icon: i.icon, onSelect: () => props.navigate ? props.navigate(i.to!) : (window.location.href = i.to!) })),
  },
])
</script>

<template>
  <SidebarProvider>
    <AppSidebar :nav="nav" :current-path="currentPath" :app-name="appName" :app-subtitle="appSubtitle" :logo-src="logoSrc" :link="link">
      <template v-if="$slots['sidebar-context']" #context>
        <slot name="sidebar-context" />
      </template>
      <template v-if="$slots['sidebar-footer']" #footer>
        <slot name="sidebar-footer" />
      </template>
    </AppSidebar>
    <SidebarInset class="bg-muted/60 min-w-0">
      <AppNavbar :user="user" search @search="paletteOpen = true" @logout="$emit('logout')" @change-role="(r) => $emit('changeRole', r)" @change-module="$emit('changeModule')">
        <template v-if="$slots['navbar-actions']" #actions>
          <slot name="navbar-actions" />
        </template>
        <template v-if="$slots['user-menu']" #user-menu>
          <slot name="user-menu" />
        </template>
        <template #actions>
          <slot name="navbar-actions" />
        </template>
        <template #user-menu>
          <slot name="user-menu" />
        </template>
      </AppNavbar>
      <main class="flex-1 p-4 md:p-6">
        <AppBreadcrumb v-if="breadcrumbs?.length" :items="breadcrumbs" :separator="breadcrumbSeparator" :link="link" class="mb-4" />
        <slot />
      </main>
    </SidebarInset>
    <CommandPalette v-model:open="paletteOpen" :groups="paletteGroups" />
  </SidebarProvider>
</template>
