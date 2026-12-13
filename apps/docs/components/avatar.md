<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Avatar

A profile photo with initials as the fallback.

<Demo center>
<UiAvatar><UiAvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ahmad" /><UiAvatarFallback>AF</UiAvatarFallback></UiAvatar>
<UiAvatar><UiAvatarFallback>SN</UiAvatarFallback></UiAvatar>
<UiAvatar class="size-12 rounded-lg"><UiAvatarFallback class="rounded-lg">RP</UiAvatarFallback></UiAvatar>
</Demo>

```vue
<UiAvatar><UiAvatarImage src="https://i.pravatar.cc/80?img=12" alt="Ahmad" /><UiAvatarFallback>AF</UiAvatarFallback></UiAvatar>
<UiAvatar><UiAvatarFallback>SN</UiAvatarFallback></UiAvatar>
<UiAvatar class="size-12 rounded-lg"><UiAvatarFallback class="rounded-lg">RP</UiAvatarFallback></UiAvatar>
```

Stacked avatars: [`AvatarGroup`](./avatar-group).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Avatar, AvatarFallback, AvatarImage } from '@unuy/vue/avatar'
```

Components: `UiAvatar`, `UiAvatarFallback`, `UiAvatarImage`

The full API (props, events, slots) is the same as [shadcn-vue Avatar](https://www.shadcn-vue.com/docs/components/avatar); styles already use the UNU tokens.
