<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Switch

Saklar on/off untuk pengaturan yang langsung berlaku. Ukuran default 44×24 (Preline); `size="sm"` untuk versi kecil; `icons` menampilkan ✕/✓ di dalam saklar.

<Demo>
<div class="grid gap-4">
  <div class="flex items-center gap-2"><UiSwitch id="sw" default-value /><UiLabel for="sw">Tampilkan nilai ke mahasiswa</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw2" default-value icons /><UiLabel for="sw2">HTTPS Redirect</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw3" size="sm" /><UiLabel for="sw3">Mode ringkas</UiLabel></div>
</div>
</Demo>

```vue
<div class="grid gap-4">
  <div class="flex items-center gap-2"><UiSwitch id="sw" default-value /><UiLabel for="sw">Tampilkan nilai ke mahasiswa</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw2" default-value icons /><UiLabel for="sw2">HTTPS Redirect</UiLabel></div>
  <div class="flex items-center gap-2"><UiSwitch id="sw3" size="sm" /><UiLabel for="sw3">Mode ringkas</UiLabel></div>
</div>
```

Untuk halaman pengaturan berisi banyak saklar pakai block [Settings](/id/blocks/settings).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Switch } from '@unuy/vue/switch'
```

Komponen: `UiSwitch`

API lengkap (props, events, slots) sama dengan [shadcn-vue Switch](https://www.shadcn-vue.com/docs/components/switch); style sudah memakai token UNU.
