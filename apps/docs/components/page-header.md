# Page Header

The page title row plus CTA. Data page order: breadcrumb → **PageHeader** → filters/search → table.

<script setup>
import { GraduationCap, Plus, Download } from '@lucide/vue'
</script>

<Demo>
  <UiPageHeader class="w-full" title="Mahasiswa" description="Kelola data mahasiswa aktif" :icon="GraduationCap">
    <template #actions>
      <UiButton variant="outline"><Download /> Ekspor</UiButton>
      <UiButton><Plus /> Tambah Mahasiswa</UiButton>
    </template>
  </UiPageHeader>
</Demo>

```vue
<UiPageHeader title="Mahasiswa" description="Kelola data mahasiswa aktif" :icon="GraduationCap">
  <template #actions>
    <UiButton><Plus /> Tambah Mahasiswa</UiButton>
  </template>
</UiPageHeader>
```

Props: `title` (required), `description`, `icon`. Slot: `actions`.
