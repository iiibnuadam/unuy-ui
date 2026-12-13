# Command Palette

Search menus and quick actions with ⌘K / Ctrl+K. `AppShell` already mounts it (the sidebar menu is added automatically); use it directly when you need it outside the shell.

<script setup>
import { ref } from 'vue'
import { Plus, FileDown } from '@lucide/vue'
import { toast } from 'vue-sonner'
const open = ref(false)
const groups = [{ heading: 'Aksi Cepat', items: [
  { label: 'Tambah Mahasiswa', icon: Plus, onSelect: () => toast('Tambah') },
  { label: 'Ekspor Nilai', icon: FileDown, shortcut: '⌘E', onSelect: () => toast('Ekspor') },
] }]
</script>

<Demo center>
  <UiButton variant="outline" @click="open = true">Buka (atau tekan ⌘K)</UiButton>
  <UiCommandPalette v-model:open="open" :groups="groups" />
  <UiToaster />
</Demo>

```vue
<UiCommandPalette v-model:open="open" :groups="[{ heading: 'Aksi Cepat', items: [{ label: 'Tambah Mahasiswa', icon: Plus, onSelect: add }] }]" />
```

In `AppShell`: the `commands` prop adds groups, e.g. "Aksi Cepat" (quick actions).
