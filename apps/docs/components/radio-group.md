<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Radio Group

Pilih satu dari sedikit opsi yang semuanya terlihat.

<Demo>
<UiRadioGroup default-value="reguler" class="gap-3">
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r1" value="reguler" /><UiLabel for="r1">Kelas reguler</UiLabel></div>
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r2" value="karyawan" /><UiLabel for="r2">Kelas karyawan</UiLabel></div>
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r3" value="daring" /><UiLabel for="r3">Kelas daring</UiLabel></div>
</UiRadioGroup>
</Demo>

```vue
<UiRadioGroup default-value="reguler" class="gap-3">
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r1" value="reguler" /><UiLabel for="r1">Kelas reguler</UiLabel></div>
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r2" value="karyawan" /><UiLabel for="r2">Kelas karyawan</UiLabel></div>
  <div class="flex items-center gap-2"><UiRadioGroupItem id="r3" value="daring" /><UiLabel for="r3">Kelas daring</UiLabel></div>
</UiRadioGroup>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { RadioGroup, RadioGroupItem } from '@unuy/vue/radio-group'
```

Komponen: `UiRadioGroup`, `UiRadioGroupItem`

API lengkap (props, events, slots) sama dengan [shadcn-vue Radio Group](https://www.shadcn-vue.com/docs/components/radio-group); style sudah memakai token UNU.
