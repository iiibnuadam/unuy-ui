<script setup lang="ts">
import type { ShellUser } from "./types"
import { Check, ChevronDown, ChevronRight, Database, LogOut, Search, ShieldCheck } from "@lucide/vue"
import { ref } from "vue"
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

defineEmits<{ search: [], logout: [], changeRole: [role: string], changeModule: [] }>()

const rolesOpen = ref(false)
const row = "rounded-lg border px-3 py-2.5"

const initials = (name: string) => name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
</script>

<template>
  <header class="bg-background sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b px-4">
    <SidebarTrigger class="-ml-1" />
    <Separator orientation="vertical" class="data-[orientation=vertical]:h-4" />

    <button
      v-if="search"
      type="button"
      class="bg-muted/70 text-muted-foreground hover:bg-muted hidden h-10 w-full max-w-md items-center gap-3 rounded-full px-3 text-sm transition-colors md:flex"
      @click="$emit('search')"
    >
      <Kbd class="bg-background rounded-full">⌘ K</Kbd>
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
      <DropdownMenuContent align="end" class="w-80 rounded-xl p-4">
        <div class="flex items-center gap-4">
          <Avatar class="size-14">
            <AvatarImage v-if="user.avatar" :src="user.avatar" :alt="user.name" />
            <AvatarFallback>{{ initials(user.name) }}</AvatarFallback>
          </Avatar>
          <div class="min-w-0">
            <p class="text-base leading-snug font-bold break-words">{{ user.name }}</p>
            <p class="text-muted-foreground text-xs">{{ [user.role, user.module].filter(Boolean).join(" • ") || user.email }}</p>
          </div>
        </div>
        <template v-if="user.module">
          <DropdownMenuSeparator class="-mx-0 my-4" />
          <p class="text-muted-foreground text-xs">Saat ini Anda sedang mengakses</p>
          <p class="mt-1 text-sm font-bold">{{ user.module }}</p>
        </template>
        <DropdownMenuSeparator class="-mx-0 my-4" />
        <div class="space-y-2">
          <template v-if="(user.roles?.length ?? 0) > 1">
            <DropdownMenuItem :class="row" :aria-expanded="rolesOpen" @select="(e: Event) => { e.preventDefault(); rolesOpen = !rolesOpen }">
              <ShieldCheck /> <span class="flex-1">Ubah Role<template v-if="user.role"> ({{ user.role }})</template></span>
              <ChevronDown :class="['text-muted-foreground transition-transform', rolesOpen && 'rotate-180']" />
            </DropdownMenuItem>
            <template v-if="rolesOpen">
              <DropdownMenuItem v-for="r in user.roles" :key="r" class="pl-10" @select="$emit('changeRole', r)">
                <span class="flex-1">{{ r }}</span>
                <Check v-if="r === user.role" class="text-primary" />
              </DropdownMenuItem>
            </template>
          </template>
          <DropdownMenuItem v-if="user.module" :class="row" @select="$emit('changeModule')">
            <Database /> <span class="flex-1">Ubah Modul</span> <ChevronRight class="text-muted-foreground" />
          </DropdownMenuItem>
          <slot name="user-menu" />
          <DropdownMenuItem variant="destructive" :class="[row, 'border-destructive/40']" @select="$emit('logout')">
            <LogOut /> Keluar Sesi
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  </header>
</template>
