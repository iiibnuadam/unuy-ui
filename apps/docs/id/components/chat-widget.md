# Chat Widget

Tombol chat mengambang + panel percakapan. Kirim pesan ke backend/AI Anda lewat event `send`.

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
| `loading` | `false` — indikator "Mengetik..." |
| `title` / `subtitle` / `placeholder` | teks bawaan |
| `inline` | `false` — render panel langsung tanpa tombol mengambang |
| `v-model:open` | `false` |

Slot `message` untuk render markdown/kode; slot `empty` untuk saran pertanyaan. Untuk UI chat penuh, gunakan juga primitive `Message`, `Bubble`, `Attachment`, `MessageScroller`, `Trace` dari shadcn-vue.
