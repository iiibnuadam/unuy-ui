<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Message Scroller

Area pesan yang otomatis menempel ke bawah saat pesan baru masuk, dengan tombol "ke pesan terbaru". Dipakai oleh [`ChatWidget`](./chat-widget).

```vue
<UiMessageScrollerProvider>
  <UiMessageScroller class="h-96">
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
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { MessageScroller, MessageScrollerButton, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from '@unuy/vue/message-scroller'
```

Komponen: `UiMessageScroller`, `UiMessageScrollerButton`, `UiMessageScrollerContent`, `UiMessageScrollerItem`, `UiMessageScrollerProvider`, `UiMessageScrollerViewport` · composable: `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility`

API lengkap (props, events, slots) sama dengan [shadcn-vue Message Scroller](https://www.shadcn-vue.com/docs/components/message-scroller); style sudah memakai token UNU.
