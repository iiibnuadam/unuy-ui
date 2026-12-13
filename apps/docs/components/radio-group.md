<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Radio Group

Pick one of a few options that are all visible.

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { RadioGroup, RadioGroupItem } from '@unuy/vue/radio-group'
```

Components: `UiRadioGroup`, `UiRadioGroupItem`

The full API (props, events, slots) is the same as [shadcn-vue Radio Group](https://www.shadcn-vue.com/docs/components/radio-group); styles already use the UNU tokens.
