# Profile

A profile page for a student, lecturer or user: a header with cover, avatar, status badges, short info and actions, then labeled data cards.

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

| Component | Props / slot |
|---|---|
| `ProfileHeader` | `name`, `subtitle`, `avatar`, `cover` (without one: the UNU green gradient), `badges: { label, variant? }[]`, `meta: { label, icon?, href? }[]`; slot `actions`, default slot under the header (e.g. `Tabs`) |
| `ProfileDetails` | `title`, `description`, `fields: { label, value?, wide? }[]`, `columns: 1 \| 2`, `empty` (text for empty values, default `—`); slot `actions` |
