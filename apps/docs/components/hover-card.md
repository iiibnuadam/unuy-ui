<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Hover Card

Pratinjau saat kursor diarahkan ke tautan.

<Demo center>
<UiHoverCard>
  <UiHoverCardTrigger as-child><UiButton variant="link">@ahmadfauzi</UiButton></UiHoverCardTrigger>
  <UiHoverCardContent class="w-72">
    <div class="flex gap-3">
      <UiAvatar><UiAvatarFallback>AF</UiAvatarFallback></UiAvatar>
      <div><p class="text-sm font-semibold">Ahmad Fauzi</p><p class="text-muted-foreground text-xs">Informatika · Angkatan 2022</p></div>
    </div>
  </UiHoverCardContent>
</UiHoverCard>
</Demo>

```vue
<UiHoverCard>
  <UiHoverCardTrigger as-child><UiButton variant="link">@ahmadfauzi</UiButton></UiHoverCardTrigger>
  <UiHoverCardContent class="w-72">
    <div class="flex gap-3">
      <UiAvatar><UiAvatarFallback>AF</UiAvatarFallback></UiAvatar>
      <div><p class="text-sm font-semibold">Ahmad Fauzi</p><p class="text-muted-foreground text-xs">Informatika · Angkatan 2022</p></div>
    </div>
  </UiHoverCardContent>
</UiHoverCard>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@unuy/vue/hover-card'
```

Komponen: `UiHoverCard`, `UiHoverCardContent`, `UiHoverCardTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Hover Card](https://www.shadcn-vue.com/docs/components/hover-card); style sudah memakai token UNU.
