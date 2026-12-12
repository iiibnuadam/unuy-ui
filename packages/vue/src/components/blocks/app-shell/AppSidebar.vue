<script setup lang="ts">
import type { LinkComponent, NavGroup } from "./types"
import { ChevronRight } from "@lucide/vue"
import { computed } from "vue"
import { AppLogo } from "@/components/ui/app-logo"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { activePath, isActive, linkProps } from "./types"

const props = withDefaults(defineProps<{
  nav: NavGroup[]
  currentPath: string
  appName: string
  appSubtitle?: string
  logoSrc?: string
  link?: LinkComponent
}>(), { link: "a" })

const { state } = useSidebar()
const active = computed(() => activePath(props.nav, props.currentPath))
</script>

<template>
  <Sidebar collapsible="icon">
    <SidebarHeader class="h-16 justify-center border-b">
      <AppLogo :name="appName" :subtitle="appSubtitle" :src="logoSrc" :icon-only="state === 'collapsed'" />
    </SidebarHeader>
    <div v-if="$slots.context && state !== 'collapsed'" class="border-b p-3">
      <slot name="context" />
    </div>
    <SidebarContent>
      <SidebarGroup v-for="(group, gi) in nav" :key="group.label ?? gi">
        <SidebarGroupLabel v-if="group.label" class="text-xs font-semibold tracking-wide uppercase">{{ group.label }}</SidebarGroupLabel>
        <SidebarMenu>
          <template v-for="item in group.items" :key="item.title">
            <Collapsible v-if="item.children?.length" v-slot="{ open }" as-child :default-open="isActive(item, active)" class="group/collapsible">
              <SidebarMenuItem>
                <CollapsibleTrigger as-child>
                  <SidebarMenuButton :tooltip="item.title" :is-active="state === 'collapsed' && isActive(item, active)">
                    <component :is="item.icon" v-if="item.icon" />
                    <span>{{ item.title }}</span>
                    <ChevronRight :class="['ml-auto transition-transform duration-200', open && 'rotate-90']" />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem v-for="child in item.children" :key="child.title">
                      <SidebarMenuSubButton as-child :is-active="isActive(child, active)" class="relative data-[active=true]:before:bg-primary data-[active=true]:before:absolute data-[active=true]:before:left-2.5 data-[active=true]:before:h-4 data-[active=true]:before:w-0.5 data-[active=true]:before:rounded-full data-[active=true]:pl-5">
                        <component :is="link" v-bind="linkProps(link, child.to)">
                          <span>{{ child.title }}</span>
                        </component>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
            <SidebarMenuItem v-else>
              <SidebarMenuButton as-child :tooltip="item.title" :is-active="isActive(item, active)">
                <component :is="link" v-bind="linkProps(link, item.to)">
                  <component :is="item.icon" v-if="item.icon" />
                  <span>{{ item.title }}</span>
                </component>
              </SidebarMenuButton>
              <SidebarMenuBadge v-if="item.badge !== undefined">{{ item.badge }}</SidebarMenuBadge>
            </SidebarMenuItem>
          </template>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter v-if="$slots.footer">
      <slot name="footer" />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>
