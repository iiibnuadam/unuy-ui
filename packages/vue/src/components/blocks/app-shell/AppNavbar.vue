<script setup lang="ts">
import type { ShellUser } from "./types"
import { ChevronsUpDown, LogOut, Search } from "@lucide/vue"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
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
}>()

defineEmits<{ search: [], logout: [] }>()

const initials = (name: string) => name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
</script>

<template>
  <header class="bg-background sticky top-0 z-40 flex h-16 shrink-0 items-center gap-2 border-b px-4">
    <SidebarTrigger class="-ml-1" />
    <Separator orientation="vertical" class="mr-2 data-[orientation=vertical]:h-4" />
    <div class="min-w-0 flex-1">
      <slot name="start" />
    </div>

    <button
      v-if="search"
      type="button"
      class="border-input bg-background text-muted-foreground hover:bg-accent hidden h-9 w-64 items-center gap-2 rounded-full border px-3 text-sm shadow-xs md:flex"
      @click="$emit('search')"
    >
      <Search class="size-4" />
      <span class="flex-1 text-left">Cari...</span>
      <Kbd>⌘K</Kbd>
    </button>

    <slot name="actions" />

    <DropdownMenu v-if="user">
      <DropdownMenuTrigger class="hover:bg-accent flex items-center gap-2 rounded-full p-1 pr-2 text-left">
        <Avatar class="size-8">
          <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
          <AvatarFallback>{{ initials(user.name) }}</AvatarFallback>
        </Avatar>
        <span class="hidden min-w-0 leading-tight sm:block">
          <span class="block max-w-40 truncate text-sm font-medium">{{ user.name }}</span>
          <span v-if="user.role" class="text-muted-foreground block max-w-40 truncate text-xs">{{ user.role }}</span>
        </span>
        <ChevronsUpDown class="text-muted-foreground hidden size-4 sm:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" class="w-56">
        <DropdownMenuLabel class="font-normal">
          <p class="text-sm font-medium">{{ user.name }}</p>
          <p v-if="user.email" class="text-muted-foreground text-xs">{{ user.email }}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <slot name="user-menu" />
        <DropdownMenuItem variant="destructive" @select="$emit('logout')">
          <LogOut /> Keluar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </header>
</template>
