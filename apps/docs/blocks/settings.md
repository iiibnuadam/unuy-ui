# Settings

Halaman pengaturan: daftar bagian di kiri, kartu bagian dengan header abu-abu, dan baris judul + deskripsi + kontrol (switch, input, select) di kanan.

<Demo src="/preview/settings" :height="820" />

```vue
<script setup lang="ts">
const sections = [
  { id: 'basic', label: 'Basic' },
  { id: 'privacy', label: 'Privacy & HTTPS' },
]
const active = ref('privacy')
const indexable = ref(true)
</script>

<template>
  <UiSettingsLayout v-model="active" :sections="sections">
    <UiSettingsSection v-if="active === 'privacy'" title="Privacy">
      <UiSettingsRow for="index" title="Visible to Search Engine" description="Mengatur apakah website boleh diindeks.">
        <UiSwitch id="index" v-model="indexable" icons />
      </UiSettingsRow>
    </UiSettingsSection>
  </UiSettingsLayout>
</template>
```

| Komponen | Props / slot |
|---|---|
| `SettingsLayout` | `sections: { id, label }[]`, `v-model` (id aktif); slot default (dapat `active`) |
| `SettingsSection` | `title`, `description`; slot default (baris), `actions` (kanan header), `footer` (tombol simpan) |
| `SettingsRow` | `title`, `description`, `for` (id kontrol); slot default = kontrol |

Pelengkap di demo: `PageHeader` dengan aksi, `HeaderDetail` dengan `fields` (strip status/URL/tanggal), `Switch` dengan `icons`, dan slot `sidebar-context` + `navbar-actions` di `AppShell`.
