<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Carousel

An Embla-based slider. The `opts` and `plugins` props are passed to Embla.

<Demo>
<UiCarousel class="mx-12 w-full max-w-xs" :opts="{ loop: true }">
  <UiCarouselContent>
    <UiCarouselItem v-for="n in 5" :key="n">
      <div class="bg-unu-50 text-unu-700 flex aspect-square items-center justify-center rounded-lg text-4xl font-semibold">{{ n }}</div>
    </UiCarouselItem>
  </UiCarouselContent>
  <UiCarouselPrevious />
  <UiCarouselNext />
</UiCarousel>
</Demo>

```vue
<UiCarousel class="mx-12 w-full max-w-xs" :opts="{ loop: true }">
  <UiCarouselContent>
    <UiCarouselItem v-for="n in 5" :key="n">
      <div class="bg-unu-50 text-unu-700 flex aspect-square items-center justify-center rounded-lg text-4xl font-semibold">{{ n }}</div>
    </UiCarouselItem>
  </UiCarouselContent>
  <UiCarouselPrevious />
  <UiCarouselNext />
</UiCarousel>
```

For the campus landing page there are [`GalleryCarousel` and `QuoteCarousel`](/blocks/campus).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@unuy/vue/carousel'
```

Components: `UiCarousel`, `UiCarouselContent`, `UiCarouselItem`, `UiCarouselNext`, `UiCarouselPrevious` · composable: `useCarousel`

The full API (props, events, slots) is the same as [shadcn-vue Carousel](https://www.shadcn-vue.com/docs/components/carousel); styles already use the UNU tokens.
