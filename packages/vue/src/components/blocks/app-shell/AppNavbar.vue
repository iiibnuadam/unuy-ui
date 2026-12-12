<script setup lang="ts">
import type { ShellUser } from "./types"
import { ChevronDown, LogOut, Search } from "@lucide/vue"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

defineProps<{
  user?: ShellUser
  /** Show the search button that opens the command palette. */
  search?: boolean
  /** Label of the search button. */
  searchLabel?: string
}>()

defineEmits<{ search: [], logout: [] }>()

const initials = (name: string) => name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
</script>

<template>
  <header class="bg-background sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b px-4">
    <SidebarTrigger class="-ml-1" />
    <Separator orientation="vertical" class="data-[orientation=vertical]:h-4" />

    <button
      v-if="search"
      type="button"
      class="bg-muted/70 text-muted-foreground hover:bg-muted hidden h-11.5 w-full max-w-md items-center gap-3 rounded-lg px-3 text-sm transition-colors md:flex"
      @click="$emit('search')"
    >
      <Kbd class="bg-background">⌘ K</Kbd>
      <span class="flex-1 text-left">{{ searchLabel ?? "Aksi Cepat" }}</span>
      <Search class="size-4" />
    </button>
    <div class="min-w-0 flex-1">
      <slot name="start" />
    </div>

    <slot name="actions" />

    <DropdownMenu v-if="user">
      <DropdownMenuTrigger class="hover:bg-muted flex items-center gap-3 rounded-lg p-1.5 pr-2 text-left">
        <Avatar class="size-9">
          <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
          <AvatarFallback>{{ initials(user.name) }}</AvatarFallback>
        </Avatar>
        <span class="hidden min-w-0 leading-tight sm:block">
          <span class="block max-w-40 truncate text-sm font-semibold">{{ user.name }}</span>
          <span v-if="user.role" class="text-muted-foreground block max-w-40 truncate text-xs">{{ user.role }}</span>
        </span>
        <ChevronDown class="text-muted-foreground hidden size-4 sm:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-60 p-0">
        <div class="bg-muted/60 rounded-t-lg border-b px-4 py-3">
          <p class="text-muted-foreground text-xs">Masuk sebagai</p>
          <p class="truncate text-sm font-medium">{{ user.email ?? user.name }}</p>
        </div>
        <div class="space-y-0.5 p-1">
          <slot name="user-menu" />
          <DropdownMenuSeparator v-if="$slots['user-menu']" />
          <DropdownMenuItem variant="destructive" @select="$emit('logout')">
            <LogOut /> Keluar
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  </header>
</template>
