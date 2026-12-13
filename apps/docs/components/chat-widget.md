# Chat Widget

A floating chat button plus a conversation panel. Send messages to your backend/AI through the `send` event.

<script setup>
import { ref } from 'vue'
const messages = ref([{ id: 1, role: 'assistant', content: 'Halo! Ada yang bisa dibantu soal KRS?' }])
const loading = ref(false)
function send(text) {
  messages.value.push({ id: Date.now(), role: 'user', content: text })
  loading.value = true
  setTimeout(() => { messages.value.push({ id: Date.now() + 1, role: 'assistant', content: 'Pengisian KRS dibuka 1–14 Agustus.' }); loading.value = false }, 900)
}
</script>

<Demo center>
  <UiChatWidget inline :messages="messages" :loading="loading" @send="send" />
</Demo>

```vue
<script setup lang="ts">
import type { ChatMessage } from '@unuy/vue/chat-widget'

const messages = ref<ChatMessage[]>([])
const loading = ref(false)

async function send(text: string) {
  messages.value.push({ id: crypto.randomUUID(), role: 'user', content: text })
  loading.value = true
  const reply = await $fetch<string>('/api/chat', { method: 'POST', body: { messages: messages.value } })
  messages.value.push({ id: crypto.randomUUID(), role: 'assistant', content: reply })
  loading.value = false
}
</script>

<template>
  <UiChatWidget :messages="messages" :loading="loading" @send="send" />
</template>
```

| Prop | Default |
|---|---|
| `messages` | `{ id, role: 'user' \| 'assistant', content }[]` |
| `loading` | `false` — "Mengetik..." (typing) indicator |
| `title` / `subtitle` / `placeholder` | built-in text |
| `inline` | `false` — render the panel directly, without the floating button |
| `v-model:open` | `false` |

Slot `message` renders markdown/code; slot `empty` shows suggested questions. For a full chat UI, also use the `Message`, `Bubble`, `Attachment`, `MessageScroller` and `Trace` primitives.
