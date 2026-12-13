# Tabs

Tabs split the content of one page. Five styles from Figma (Navs/Tabs), horizontal or vertical, with count badges.

<script setup>
import { User, Users, FolderKanban } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-6">
    <UiTabs v-for="v in ['segment', 'underline', 'pills', 'pills-gray', 'text']" :key="v" default-value="profil">
      <p class="text-muted-foreground text-xs">{{ v }}</p>
      <UiTabsList :variant="v">
        <UiTabsTrigger value="profil"><User /> Profil</UiTabsTrigger>
        <UiTabsTrigger value="tim"><Users /> Tim</UiTabsTrigger>
        <UiTabsTrigger value="proyek" :count="3"><FolderKanban /> Proyek</UiTabsTrigger>
        <UiTabsTrigger value="koneksi" disabled>Koneksi</UiTabsTrigger>
      </UiTabsList>
    </UiTabs>
  </div>
</Demo>

```vue
<UiTabs default-value="biodata">
  <UiTabsList variant="underline">
    <UiTabsTrigger value="biodata">Biodata</UiTabsTrigger>
    <UiTabsTrigger value="krs" :count="3">KRS</UiTabsTrigger>
  </UiTabsList>
  <UiTabsContent value="biodata">…</UiTabsContent>
  <UiTabsContent value="krs">…</UiTabsContent>
</UiTabs>
```

## Vertical and full width

<Demo>
  <div class="grid w-full gap-8 md:grid-cols-2">
    <UiTabs default-value="umum" orientation="vertical">
      <UiTabsList variant="underline">
        <UiTabsTrigger value="umum">Umum</UiTabsTrigger>
        <UiTabsTrigger value="keamanan">Keamanan</UiTabsTrigger>
        <UiTabsTrigger value="notifikasi" :count="2">Notifikasi</UiTabsTrigger>
      </UiTabsList>
      <UiTabsContent value="umum" class="text-sm">Pengaturan umum.</UiTabsContent>
      <UiTabsContent value="keamanan" class="text-sm">Password dan sesi.</UiTabsContent>
      <UiTabsContent value="notifikasi" class="text-sm">Email dan push.</UiTabsContent>
    </UiTabs>
    <UiTabs default-value="a">
      <UiTabsList variant="pills" fill>
        <UiTabsTrigger value="a">Semua</UiTabsTrigger>
        <UiTabsTrigger value="b">Aktif</UiTabsTrigger>
        <UiTabsTrigger value="c">Arsip</UiTabsTrigger>
      </UiTabsList>
    </UiTabs>
  </div>
</Demo>

| Component | Prop | Values |
|---|---|---|
| `TabsList` | `variant` | `'segment'` (default) \| `'underline'` \| `'pills'` \| `'pills-gray'` \| `'text'` |
| `TabsList` | `fill` | `boolean` — triggers share the full width |
| `TabsTrigger` | `count` | `number \| string` — small badge |
| `Tabs` | `orientation` | `'horizontal' \| 'vertical'` (reka-ui) |

Other props are the same as [shadcn-vue Tabs](https://www.shadcn-vue.com/docs/components/tabs).
