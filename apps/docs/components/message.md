<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Message

Pesan chat lengkap dengan avatar, header, isi, dan footer. Isi biasanya `Bubble`.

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

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from '@unuy/vue/message'
```

Komponen: `UiMessage`, `UiMessageAvatar`, `UiMessageContent`, `UiMessageFooter`, `UiMessageGroup`, `UiMessageHeader`

API lengkap (props, events, slots) sama dengan [shadcn-vue Message](https://www.shadcn-vue.com/docs/components/message); style sudah memakai token UNU.
