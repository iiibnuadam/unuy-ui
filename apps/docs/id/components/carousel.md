<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Carousel

Slider berbasis Embla. Prop `opts` dan `plugins` diteruskan ke Embla.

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

Untuk landing kampus ada [`GalleryCarousel` dan `QuoteCarousel`](/id/blocks/campus).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@unuy/vue/carousel'
```

Komponen: `UiCarousel`, `UiCarouselContent`, `UiCarouselItem`, `UiCarouselNext`, `UiCarouselPrevious` · composable: `useCarousel`

API lengkap (props, events, slots) sama dengan [shadcn-vue Carousel](https://www.shadcn-vue.com/docs/components/carousel); style sudah memakai token UNU.
