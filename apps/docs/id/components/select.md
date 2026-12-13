<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Select

Dropdown pilihan tunggal. Dengan pencarian: [`Combobox`](./combobox); banyak pilihan: [`MultiSelect`](./multi-select).

<Demo>
<UiSelect>
  <UiSelectTrigger class="w-64"><UiSelectValue placeholder="Pilih fakultas" /></UiSelectTrigger>
  <UiSelectContent>
    <UiSelectGroup>
      <UiSelectLabel>Fakultas</UiSelectLabel>
      <UiSelectItem value="ft">Teknologi</UiSelectItem>
      <UiSelectItem value="feb">Ekonomi & Bisnis</UiSelectItem>
      <UiSelectItem value="fk">Kesehatan</UiSelectItem>
    </UiSelectGroup>
  </UiSelectContent>
</UiSelect>
</Demo>

```vue
<UiSelect>
  <UiSelectTrigger class="w-64"><UiSelectValue placeholder="Pilih fakultas" /></UiSelectTrigger>
  <UiSelectContent>
    <UiSelectGroup>
      <UiSelectLabel>Fakultas</UiSelectLabel>
      <UiSelectItem value="ft">Teknologi</UiSelectItem>
      <UiSelectItem value="feb">Ekonomi & Bisnis</UiSelectItem>
      <UiSelectItem value="fk">Kesehatan</UiSelectItem>
    </UiSelectGroup>
  </UiSelectContent>
</UiSelect>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@unuy/vue/select'
```

Komponen: `UiSelect`, `UiSelectContent`, `UiSelectGroup`, `UiSelectItem`, `UiSelectItemText`, `UiSelectLabel`, `UiSelectScrollDownButton`, `UiSelectScrollUpButton`, `UiSelectSeparator`, `UiSelectTrigger`, `UiSelectValue`

API lengkap (props, events, slots) sama dengan [shadcn-vue Select](https://www.shadcn-vue.com/docs/components/select); style sudah memakai token UNU.
