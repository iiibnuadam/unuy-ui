<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Item

A list row with media, title, description and actions. Good for notification, file or settings lists.

<script setup>
import { BellRing, ChevronRight } from '@lucide/vue'
</script>

<Demo>
<UiItemGroup class="w-full max-w-md">
  <UiItem variant="outline">
    <UiItemMedia variant="icon"><BellRing /></UiItemMedia>
    <UiItemContent>
      <UiItemTitle>Batas pembayaran UKT</UiItemTitle>
      <UiItemDescription>Jatuh tempo 15 Agustus 2025</UiItemDescription>
    </UiItemContent>
    <UiItemActions><UiButton size="sm" variant="outline">Bayar</UiButton></UiItemActions>
  </UiItem>
  <UiItem variant="outline" as="a" href="#">
    <UiItemContent><UiItemTitle>Pengaturan akun</UiItemTitle></UiItemContent>
    <UiItemActions><ChevronRight class="size-4" /></UiItemActions>
  </UiItem>
</UiItemGroup>
</Demo>

```vue
<script setup lang="ts">
import { BellRing, ChevronRight } from '@lucide/vue'
</script>

<template>
<UiItemGroup class="w-full max-w-md">
  <UiItem variant="outline">
    <UiItemMedia variant="icon"><BellRing /></UiItemMedia>
    <UiItemContent>
      <UiItemTitle>Batas pembayaran UKT</UiItemTitle>
      <UiItemDescription>Jatuh tempo 15 Agustus 2025</UiItemDescription>
    </UiItemContent>
    <UiItemActions><UiButton size="sm" variant="outline">Bayar</UiButton></UiItemActions>
  </UiItem>
  <UiItem variant="outline" as="a" href="#">
    <UiItemContent><UiItemTitle>Pengaturan akun</UiItemTitle></UiItemContent>
    <UiItemActions><ChevronRight class="size-4" /></UiItemActions>
  </UiItem>
</UiItemGroup>
</template>
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@unuy/vue/item'
```

Components: `UiItem`, `UiItemActions`, `UiItemContent`, `UiItemDescription`, `UiItemFooter`, `UiItemGroup`, `UiItemHeader`, `UiItemMedia`, `UiItemSeparator`, `UiItemTitle`

The full API (props, events, slots) is the same as [shadcn-vue Item](https://www.shadcn-vue.com/docs/components/item); styles already use the UNU tokens.
