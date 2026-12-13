# Tabs

Tab untuk memisahkan konten satu halaman. Lima gaya dari Figma (Navs/Tabs), horizontal atau vertikal, dengan badge jumlah.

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

## Vertikal dan penuh lebar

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

| Komponen | Prop | Nilai |
|---|---|---|
| `TabsList` | `variant` | `'segment'` (default) \| `'underline'` \| `'pills'` \| `'pills-gray'` \| `'text'` |
| `TabsList` | `fill` | `boolean` — tombol membagi lebar penuh |
| `TabsTrigger` | `count` | `number \| string` — badge kecil |
| `Tabs` | `orientation` | `'horizontal' \| 'vertical'` (reka-ui) |

Props lain sama dengan [shadcn-vue Tabs](https://www.shadcn-vue.com/docs/components/tabs).
