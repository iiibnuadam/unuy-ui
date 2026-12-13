<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Aspect Ratio

Keeps an image or video at a fixed ratio.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { AspectRatio } from '@unuy/vue/aspect-ratio'
```

Components: `UiAspectRatio`

The full API (props, events, slots) is the same as [shadcn-vue Aspect Ratio](https://www.shadcn-vue.com/docs/components/aspect-ratio); styles already use the UNU tokens.
