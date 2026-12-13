<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Message

A full chat message with avatar, header, body and footer. The body is usually a `Bubble`.

<Demo>
<UiMessageGroup class="w-full max-w-md">
  <UiMessage>
    <UiMessageAvatar><UiAvatar class="size-8"><UiAvatarFallback>CS</UiAvatarFallback></UiAvatar></UiMessageAvatar>
    <UiMessageContent>
      <UiMessageHeader>Layanan Akademik</UiMessageHeader>
      <UiBubble variant="muted"><UiBubbleContent>Ada yang bisa kami bantu?</UiBubbleContent></UiBubble>
      <UiMessageFooter>09.12</UiMessageFooter>
    </UiMessageContent>
  </UiMessage>
  <UiMessage align="end">
    <UiMessageContent>
      <UiBubble><UiBubbleContent>Saya mau tanya soal cuti akademik.</UiBubbleContent></UiBubble>
      <UiMessageFooter>09.13</UiMessageFooter>
    </UiMessageContent>
  </UiMessage>
</UiMessageGroup>
</Demo>

```vue
<UiMessageGroup class="w-full max-w-md">
  <UiMessage>
    <UiMessageAvatar><UiAvatar class="size-8"><UiAvatarFallback>CS</UiAvatarFallback></UiAvatar></UiMessageAvatar>
    <UiMessageContent>
      <UiMessageHeader>Layanan Akademik</UiMessageHeader>
      <UiBubble variant="muted"><UiBubbleContent>Ada yang bisa kami bantu?</UiBubbleContent></UiBubble>
      <UiMessageFooter>09.12</UiMessageFooter>
    </UiMessageContent>
  </UiMessage>
  <UiMessage align="end">
    <UiMessageContent>
      <UiBubble><UiBubbleContent>Saya mau tanya soal cuti akademik.</UiBubbleContent></UiBubble>
      <UiMessageFooter>09.13</UiMessageFooter>
    </UiMessageContent>
  </UiMessage>
</UiMessageGroup>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from '@unuy/vue/message'
```

Components: `UiMessage`, `UiMessageAvatar`, `UiMessageContent`, `UiMessageFooter`, `UiMessageGroup`, `UiMessageHeader`

The full API (props, events, slots) is the same as [shadcn-vue Message](https://www.shadcn-vue.com/docs/components/message); styles already use the UNU tokens.
