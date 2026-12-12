# Stat Card

<script setup>
import { Users, BookOpen, GraduationCap } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-4 sm:grid-cols-3">
    <UiStatCard label="Mahasiswa aktif" value="4.218" :icon="Users" :change="5.2" hint="dari semester lalu" />
    <UiStatCard label="Mata kuliah" value="312" :icon="BookOpen" :change="-1.4" hint="dari semester lalu" />
    <UiStatCard label="Lulusan 2026" value="871" :icon="GraduationCap" />
  </div>
</Demo>

```vue
<UiStatCard label="Mahasiswa aktif" value="4.218" :icon="Users" :change="5.2" hint="dari semester lalu" />
```

Props: `label`, `value`, `icon`, `change` (persen; positif hijau, negatif merah), `hint`, `loading` (skeleton), `href` (seluruh kartu jadi link). Slot default untuk isi tambahan (mis. sparkline).
