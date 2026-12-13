<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Message Scroller

A message area that sticks to the bottom as new messages arrive, with a "jump to latest" button. Used by [`ChatWidget`](./chat-widget).

<script setup>
const messages = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  mine: i % 3 === 1,
  text: i % 3 === 1 ? 'Baik, terima kasih infonya.' : `Pesan ke-${i + 1}: jadwal bimbingan dipindah ke Kamis pukul 13.00.`,
}))
</script>

<Demo>
<UiMessageScrollerProvider>
  <UiMessageScroller class="h-80 w-full max-w-md rounded-lg border">
    <UiMessageScrollerViewport>
      <UiMessageScrollerContent>
        <UiMessageScrollerItem v-for="m in messages" :key="m.id">
          <UiMessage :align="m.mine ? 'end' : 'start'">
            <UiMessageContent><UiBubble><UiBubbleContent>{{ m.text }}</UiBubbleContent></UiBubble></UiMessageContent>
          </UiMessage>
        </UiMessageScrollerItem>
      </UiMessageScrollerContent>
    </UiMessageScrollerViewport>
    <UiMessageScrollerButton />
  </UiMessageScroller>
</UiMessageScrollerProvider>
</Demo>

```vue
<script setup lang="ts">
const messages = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  mine: i % 3 === 1,
  text: i % 3 === 1 ? 'Baik, terima kasih infonya.' : `Pesan ke-${i + 1}: jadwal bimbingan dipindah ke Kamis pukul 13.00.`,
}))
</script>

<template>
<UiMessageScrollerProvider>
  <UiMessageScroller class="h-80 w-full max-w-md rounded-lg border">
    <UiMessageScrollerViewport>
      <UiMessageScrollerContent>
        <UiMessageScrollerItem v-for="m in messages" :key="m.id">
          <UiMessage :align="m.mine ? 'end' : 'start'">
            <UiMessageContent><UiBubble><UiBubbleContent>{{ m.text }}</UiBubbleContent></UiBubble></UiMessageContent>
          </UiMessage>
        </UiMessageScrollerItem>
      </UiMessageScrollerContent>
    </UiMessageScrollerViewport>
    <UiMessageScrollerButton />
  </UiMessageScroller>
</UiMessageScrollerProvider>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from '@unuy/vue/message-scroller'
```

Components: `UiMessageScroller`, `UiMessageScrollerButton`, `UiMessageScrollerContent`, `UiMessageScrollerItem`, `UiMessageScrollerProvider`, `UiMessageScrollerViewport` · composable: `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility`

The full API (props, events, slots) is the same as [shadcn-vue Message Scroller](https://www.shadcn-vue.com/docs/components/message-scroller); styles already use the UNU tokens.
