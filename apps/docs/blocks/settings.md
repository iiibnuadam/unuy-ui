# Settings

A settings page: a section list on the left, section cards with a gray header, and rows of title + description + control (switch, input, select) on the right.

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

| Component | Props / slot |
|---|---|
| `SettingsLayout` | `sections: { id, label }[]`, `v-model` (active id); default slot (receives `active`) |
| `SettingsSection` | `title`, `description`; default slot (rows), `actions` (right of the header), `footer` (save button) |
| `SettingsRow` | `title`, `description`, `for` (control id); default slot = the control |

Also in the demo: `PageHeader` with actions, `HeaderDetail` with `fields` (a status/URL/date strip), `Switch` with `icons`, and the `sidebar-context` + `navbar-actions` slots of `AppShell`.
