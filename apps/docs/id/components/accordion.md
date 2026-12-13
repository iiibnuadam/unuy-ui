<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Accordion

Daftar yang bisa dibuka-tutup. Cocok untuk FAQ dan pengaturan yang jarang dipakai.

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

`type="multiple"` untuk membuka beberapa item sekaligus.

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@unuy/vue/accordion'
```

Komponen: `UiAccordion`, `UiAccordionContent`, `UiAccordionItem`, `UiAccordionTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Accordion](https://www.shadcn-vue.com/docs/components/accordion); style sudah memakai token UNU.
