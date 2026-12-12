<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Aspect Ratio

Menjaga rasio gambar atau video.

<Demo>
<div class="w-80">
  <UiAspectRatio :ratio="16 / 9" class="bg-muted overflow-hidden rounded-lg">
    <img src="https://images.unsplash.com/photo-1627556704302-624286467c65?w=800" alt="Kampus" class="size-full object-cover">
  </UiAspectRatio>
</div>
</Demo>

```vue
<div class="w-80">
  <UiAspectRatio :ratio="16 / 9" class="bg-muted overflow-hidden rounded-lg">
    <img src="https://images.unsplash.com/photo-1627556704302-624286467c65?w=800" alt="Kampus" class="size-full object-cover">
  </UiAspectRatio>
</div>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { AspectRatio } from '@unuy/vue/aspect-ratio'
```

Komponen: `UiAspectRatio`

API lengkap (props, events, slots) sama dengan [shadcn-vue Aspect Ratio](https://www.shadcn-vue.com/docs/components/aspect-ratio); style sudah memakai token UNU.
