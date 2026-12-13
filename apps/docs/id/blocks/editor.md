# Editor

Halaman tulis/ubah konten penuh layar (Website Builder, CMS berita): top bar dengan kembali + judul + aksi, form di tengah, dan kolom pengaturan (`#aside`) atau pratinjau langsung (`#preview`) di kanan.

<Demo src="/preview/editor" :height="760" />

```vue
<UiEditorLayout title="Tulis Pengumuman" back-href="/pengumuman" status="Draf tersimpan 10.21">
  <template #actions>
    <UiButton variant="ghost" size="sm" class="text-destructive">Batalkan</UiButton>
    <UiButton variant="outline" size="sm" @click="saveDraft">Simpan Draf</UiButton>
    <UiButton size="sm" @click="publish">Publikasi</UiButton>
  </template>

  <UiInput v-model="title" placeholder="Masukkan judul" />
  <UiRichTextEditor v-model="body" />

  <template #aside>
    <!-- Kategori, Tag, Gambar sampul, Tanggal, Status -->
  </template>
</UiEditorLayout>
```

## Dengan pratinjau

Untuk editor section (hero, layanan, galeri) yang perlu melihat hasil langsung: isi slot `#preview`.

<Demo src="/preview/editor-preview" :height="640" />

```vue
<UiEditorLayout title="Edit Section Hero" @back="router.back()">
  <!-- form -->
  <template #preview><HeroSection v-bind="form" /></template>
</UiEditorLayout>
```

| Prop | Tipe | Default |
|---|---|---|
| `title` | `string` | — |
| `backHref` | `string` — tanpa ini panah kembali meng-emit `back` | — |
| `backLabel` | `string` | `'Kembali'` |
| `status` | `string` — teks kecil di samping judul | — |
| `previewLabel` | `string` | `'Pratinjau'` |
| `fullHeight` | `boolean` — setinggi layar, tiap kolom scroll sendiri | `true` |

Slot: default (form), `actions`, `title-extra` (mis. tab bahasa ID/EN), `aside`, `preview`. Untuk konfirmasi simpan draf / publikasi pakai `useConfirm({ icon: FileText })`.
