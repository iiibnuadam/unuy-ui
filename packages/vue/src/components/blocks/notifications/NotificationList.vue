<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import type { NotificationItem, NotificationTone } from "./types"
import { BellOff, Bell } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref } from "vue"

const props = withDefaults(defineProps<{
  items: NotificationItem[]
  title?: string
  emptyText?: string
  /** Hide the Semua / Belum dibaca switch. */
  hideFilter?: boolean
  class?: HTMLAttributes["class"]
}>(), { title: "Notifikasi", emptyText: "Belum ada notifikasi." })

const emit = defineEmits<{ select: [item: NotificationItem], markAllRead: [] }>()

const filter = ref<"all" | "unread">("all")
const unread = computed(() => props.items.filter(i => !i.read).length)
const shown = computed(() => filter.value === "unread" ? props.items.filter(i => !i.read) : props.items)

const tones: Record<NotificationTone, string> = {
  default: "bg-muted text-muted-foreground",
  success: "bg-unu-100 text-unu-800 dark:bg-success/15 dark:text-success",
  warning: "bg-yellow-100 text-yellow-800 dark:bg-warning/20 dark:text-warning",
  info: "bg-blue-100 text-blue-800 dark:bg-info/15 dark:text-info",
  destructive: "bg-destructive/10 text-destructive",
}
</script>

<template>
  <div :class="cn('flex flex-col', props.class)">
    <header class="flex items-center justify-between gap-3 border-b px-4 py-3">
      <div class="flex items-center gap-2">
        <h3 class="font-semibold">{{ title }}</h3>
        <span v-if="unread" class="bg-primary text-primary-foreground rounded-full px-1.5 text-xs leading-5 font-semibold">{{ unread }}</span>
      </div>
      <button v-if="unread" type="button" class="text-primary text-xs font-semibold hover:underline" @click="emit('markAllRead')">Tandai semua dibaca</button>
    </header>
    <div v-if="!hideFilter" role="tablist" class="flex gap-1 border-b px-3 py-2 text-xs font-medium">
      <button
        v-for="f in ([['all', 'Semua'], ['unread', 'Belum dibaca']] as const)"
        :key="f[0]"
        type="button"
        role="tab"
        :aria-selected="filter === f[0]"
        :class="cn('rounded-md px-2.5 py-1 transition-colors', filter === f[0] ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground')"
        @click="filter = f[0]"
      >
        {{ f[1] }}
      </button>
    </div>
    <ul v-if="shown.length" class="divide-y overflow-y-auto">
      <li v-for="n in shown" :key="n.id">
        <button
          type="button"
          :class="cn('hover:bg-muted/60 flex w-full gap-3 px-4 py-3 text-left transition-colors', !n.read && 'bg-primary/5')"
          @click="emit('select', n)"
        >
          <span :class="cn('flex size-9 shrink-0 items-center justify-center rounded-full', tones[n.tone ?? 'default'])">
            <component :is="n.icon ?? Bell" class="size-4" aria-hidden="true" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="flex items-start justify-between gap-2">
              <span :class="cn('text-sm', !n.read && 'font-semibold')">{{ n.title }}</span>
              <span v-if="!n.read" class="bg-primary mt-1.5 size-2 shrink-0 rounded-full"><span class="sr-only">Belum dibaca</span></span>
            </span>
            <span v-if="n.description" class="text-muted-foreground mt-0.5 line-clamp-2 block text-xs">{{ n.description }}</span>
            <span class="text-muted-foreground mt-1 block text-xs">{{ n.time }}</span>
          </span>
        </button>
      </li>
    </ul>
    <div v-else class="text-muted-foreground flex flex-col items-center gap-2 px-4 py-10 text-sm">
      <BellOff class="size-6" aria-hidden="true" />
      {{ emptyText }}
    </div>
    <footer v-if="$slots.footer" class="border-t px-4 py-2.5 text-center text-sm">
      <slot name="footer" />
    </footer>
  </div>
</template>
