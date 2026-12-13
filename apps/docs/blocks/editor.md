# Editor

A full-screen page to write or edit content (Website Builder, news CMS): a top bar with back + title + actions, the form in the middle, and a settings column (`#aside`) or live preview (`#preview`) on the right.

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

## With a preview

For section editors (hero, services, gallery) that need to see the result live: fill the `#preview` slot.

<Demo src="/preview/editor-preview" :height="640" />

```vue
<UiEditorLayout title="Edit Section Hero" @back="router.back()">
  <!-- form -->
  <template #preview><HeroSection v-bind="form" /></template>
</UiEditorLayout>
```

| Prop | Type | Default |
|---|---|---|
| `title` | `string` | — |
| `backHref` | `string` — without it the back arrow emits `back` | — |
| `backLabel` | `string` | `'Kembali'` |
| `status` | `string` — small text next to the title | — |
| `previewLabel` | `string` | `'Pratinjau'` |
| `fullHeight` | `boolean` — screen height, each column scrolls on its own | `true` |

Slots: default (form), `actions`, `title-extra` (e.g. ID/EN language tabs), `aside`, `preview`. To confirm saving a draft or publishing use `useConfirm({ icon: FileText })`.
