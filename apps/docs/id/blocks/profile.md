# Profile

Halaman profil mahasiswa, dosen, atau pengguna: header dengan cover, avatar, badge status, info singkat dan aksi, lalu kartu data berlabel.

<Demo src="/preview/profile" :height="900" />

```vue
<UiProfileHeader
  name="Siti Nurhaliza"
  subtitle="23.11.0412 · S1 Informatika"
  :badges="[{ label: 'Aktif', variant: 'success' }]"
  :meta="[{ label: 'siti@student.unu-jogja.ac.id', icon: Mail }]"
>
  <template #actions><UiButton><Pencil /> Ubah profil</UiButton></template>
</UiProfileHeader>
<UiProfileDetails title="Data akademik" :fields="[{ label: 'NIM', value: '23.11.0412' }, { label: 'IPK', value: '3,74' }]" />
```

| Komponen | Props / slot |
|---|---|
| `ProfileHeader` | `name`, `subtitle`, `avatar`, `cover` (tanpa cover: gradien hijau UNU), `badges: { label, variant? }[]`, `meta: { label, icon?, href? }[]`; slot `actions`, slot default di bawah header (mis. `Tabs`) |
| `ProfileDetails` | `title`, `description`, `fields: { label, value?, wide? }[]`, `columns: 1 \| 2`, `empty` (teks untuk nilai kosong, default `—`); slot `actions` |
