<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Avatar

Foto profil dengan inisial sebagai cadangan.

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

Beberapa avatar bertumpuk: [`AvatarGroup`](./avatar-group).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Avatar, AvatarFallback, AvatarImage } from '@unuy/vue/avatar'
```

Komponen: `UiAvatar`, `UiAvatarFallback`, `UiAvatarImage`

API lengkap (props, events, slots) sama dengan [shadcn-vue Avatar](https://www.shadcn-vue.com/docs/components/avatar); style sudah memakai token UNU.
