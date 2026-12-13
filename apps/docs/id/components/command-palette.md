# Command Palette

Pencarian menu & aksi cepat dengan ⌘K / Ctrl+K. `AppShell` sudah memasangnya (menu sidebar otomatis masuk); pakai langsung bila butuh di luar shell.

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

Di `AppShell`: prop `commands` menambah grup, misalnya "Aksi Cepat".
