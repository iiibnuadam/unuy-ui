<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Bot, MessageCircle, SendHorizontal, X } from "@lucide/vue"
import { cn } from "cn"
import { nextTick, ref, watch } from "vue"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export interface ChatMessage {
  id: string | number
  role: "user" | "assistant"
  content: string
}

const props = withDefaults(defineProps<{
  messages: ChatMessage[]
  title?: string
  subtitle?: string
  placeholder?: string
  /** Assistant is typing. */
  loading?: boolean
  /** Render the panel inline instead of as a floating button + popup. */
  inline?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  title: "Asisten UNU",
  subtitle: "Biasanya membalas dalam beberapa detik",
  placeholder: "Tulis pesan...",
})

const emit = defineEmits<{ send: [text: string] }>()
const open = defineModel<boolean>("open", { default: false })
const draft = ref("")
const list = ref<HTMLElement>()

function send() {
  const text = draft.value.trim()
  if (!text || props.loading) return
  emit("send", text)
  draft.value = ""
}

watch(() => [props.messages.length, props.loading, open.value], async () => {
  await nextTick()
  list.value?.scrollTo({ top: list.value.scrollHeight })
})
</script>

<template>
  <div :class="cn(!inline && 'fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3', props.class)">
    <section
      v-if="inline || open"
      data-slot="chat-widget"
      :class="cn('bg-card text-card-foreground flex h-[32rem] max-h-[80dvh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border sm:w-96', !inline && 'shadow-2xl')"
      aria-label="Chat"
    >
      <header class="bg-primary text-primary-foreground flex items-center gap-3 px-4 py-3">
        <div class="flex size-9 items-center justify-center rounded-full bg-white/15"><Bot class="size-5" /></div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold">{{ title }}</p>
          <p class="truncate text-xs opacity-80">{{ subtitle }}</p>
        </div>
        <button v-if="!inline" type="button" aria-label="Tutup chat" class="rounded-full p-1 hover:bg-white/15" @click="open = false">
          <X class="size-4" />
        </button>
      </header>

      <div ref="list" class="flex flex-1 flex-col gap-3 overflow-y-auto p-4" aria-live="polite">
        <slot name="empty">
          <p v-if="!messages.length" class="text-muted-foreground m-auto text-center text-sm">Ada yang bisa dibantu?</p>
        </slot>
        <div
          v-for="m in messages"
          :key="m.id"
          :class="cn('max-w-[85%] rounded-2xl px-3.5 py-2 text-sm whitespace-pre-wrap', m.role === 'user' ? 'bg-primary text-primary-foreground self-end rounded-br-sm' : 'bg-muted self-start rounded-bl-sm')"
        >
          <slot name="message" :message="m">{{ m.content }}</slot>
        </div>
        <div v-if="loading" class="bg-muted text-muted-foreground flex items-center gap-2 self-start rounded-2xl rounded-bl-sm px-3.5 py-2 text-sm">
          <Spinner /> Mengetik...
        </div>
      </div>

      <form class="flex items-end gap-2 border-t p-3" @submit.prevent="send">
        <textarea
          v-model="draft"
          rows="1"
          :placeholder="placeholder"
          aria-label="Pesan"
          class="border-input bg-background placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 max-h-32 min-h-9 flex-1 resize-none rounded-lg border px-3 py-2 text-sm outline-none focus-visible:ring-3"
          @keydown.enter.exact.prevent="send"
        />
        <Button type="submit" size="icon" :disabled="!draft.trim() || loading" aria-label="Kirim">
          <SendHorizontal />
        </Button>
      </form>
    </section>

    <Button
      v-if="!inline"
      size="icon-lg"
      class="size-14 rounded-full shadow-lg"
      :aria-label="open ? 'Tutup chat' : 'Buka chat'"
      :aria-expanded="open"
      @click="open = !open"
    >
      <X v-if="open" class="size-6" />
      <MessageCircle v-else class="size-6" />
    </Button>
  </div>
</template>
