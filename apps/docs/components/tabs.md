<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Tabs

Tab untuk memisahkan konten satu halaman (mis. halaman detail).

<Demo>
<UiTabs default-value="biodata" class="w-full max-w-md">
  <UiTabsList>
    <UiTabsTrigger value="biodata">Biodata</UiTabsTrigger>
    <UiTabsTrigger value="akademik">Akademik</UiTabsTrigger>
    <UiTabsTrigger value="keuangan">Keuangan</UiTabsTrigger>
  </UiTabsList>
  <UiTabsContent value="biodata" class="text-sm">Data pribadi mahasiswa.</UiTabsContent>
  <UiTabsContent value="akademik" class="text-sm">KRS, KHS, transkrip.</UiTabsContent>
  <UiTabsContent value="keuangan" class="text-sm">Tagihan dan riwayat pembayaran.</UiTabsContent>
</UiTabs>
</Demo>

```vue
<UiTabs default-value="biodata" class="w-full max-w-md">
  <UiTabsList>
    <UiTabsTrigger value="biodata">Biodata</UiTabsTrigger>
    <UiTabsTrigger value="akademik">Akademik</UiTabsTrigger>
    <UiTabsTrigger value="keuangan">Keuangan</UiTabsTrigger>
  </UiTabsList>
  <UiTabsContent value="biodata" class="text-sm">Data pribadi mahasiswa.</UiTabsContent>
  <UiTabsContent value="akademik" class="text-sm">KRS, KHS, transkrip.</UiTabsContent>
  <UiTabsContent value="keuangan" class="text-sm">Tagihan dan riwayat pembayaran.</UiTabsContent>
</UiTabs>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@unuy/vue/tabs'
```

Komponen: `UiTabs`, `UiTabsContent`, `UiTabsList`, `UiTabsTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Tabs](https://www.shadcn-vue.com/docs/components/tabs); style sudah memakai token UNU.
