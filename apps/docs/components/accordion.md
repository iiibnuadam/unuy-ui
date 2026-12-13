<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Accordion

A list of sections that open and close. Good for FAQs and settings people rarely change.

<Demo>
<UiAccordion type="single" collapsible default-value="a" class="w-full max-w-lg">
  <UiAccordionItem value="a">
    <UiAccordionTrigger>Kapan pendaftaran dibuka?</UiAccordionTrigger>
    <UiAccordionContent>Gelombang 1 dibuka 1 Januari sampai 31 Maret.</UiAccordionContent>
  </UiAccordionItem>
  <UiAccordionItem value="b">
    <UiAccordionTrigger>Apakah ada beasiswa?</UiAccordionTrigger>
    <UiAccordionContent>Ada: beasiswa prestasi, KIP Kuliah, dan beasiswa yayasan.</UiAccordionContent>
  </UiAccordionItem>
</UiAccordion>
</Demo>

```vue
<UiAccordion type="single" collapsible default-value="a" class="w-full max-w-lg">
  <UiAccordionItem value="a">
    <UiAccordionTrigger>Kapan pendaftaran dibuka?</UiAccordionTrigger>
    <UiAccordionContent>Gelombang 1 dibuka 1 Januari sampai 31 Maret.</UiAccordionContent>
  </UiAccordionItem>
  <UiAccordionItem value="b">
    <UiAccordionTrigger>Apakah ada beasiswa?</UiAccordionTrigger>
    <UiAccordionContent>Ada: beasiswa prestasi, KIP Kuliah, dan beasiswa yayasan.</UiAccordionContent>
  </UiAccordionItem>
</UiAccordion>
```

`type="multiple"` lets several items stay open at once.

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@unuy/vue/accordion'
```

Components: `UiAccordion`, `UiAccordionContent`, `UiAccordionItem`, `UiAccordionTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Accordion](https://www.shadcn-vue.com/docs/components/accordion); styles already use the UNU tokens.
