<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Hover Card

A preview shown when the pointer rests on a link.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@unuy/vue/hover-card'
```

Components: `UiHoverCard`, `UiHoverCardContent`, `UiHoverCardTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Hover Card](https://www.shadcn-vue.com/docs/components/hover-card); styles already use the UNU tokens.
