<script setup lang="ts">
import type { NotificationItem } from "./types"
import { Bell } from "@lucide/vue"
import { computed } from "vue"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import NotificationList from "./NotificationList.vue"

const props = defineProps<{ items: NotificationItem[], title?: string, emptyText?: string }>()
const emit = defineEmits<{ select: [item: NotificationItem], markAllRead: [] }>()
const open = defineModel<boolean>("open", { default: false })
const unread = computed(() => props.items.filter(i => !i.read).length)
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button variant="ghost" size="icon" class="relative" :aria-label="unread ? `Notifikasi, ${unread} belum dibaca` : 'Notifikasi'">
        <Bell />
        <span v-if="unread" class="bg-destructive text-destructive-foreground absolute -top-0.5 -right-0.5 min-w-4 rounded-full px-1 text-[10px] leading-4 font-semibold">{{ unread > 9 ? '9+' : unread }}</span>
      </Button>
    </PopoverTrigger>
    <PopoverContent align="end" class="w-[min(24rem,calc(100vw-2rem))] p-0">
      <NotificationList :items="items" :title="title" :empty-text="emptyText" class="max-h-[28rem]" @select="emit('select', $event)" @mark-all-read="emit('markAllRead')">
        <template v-if="$slots.footer" #footer><slot name="footer" /></template>
      </NotificationList>
    </PopoverContent>
  </Popover>
</template>
