<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Select

A single-choice dropdown. With search: [`Combobox`](./combobox); several picks: [`MultiSelect`](./multi-select).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@unuy/vue/select'
```

Components: `UiSelect`, `UiSelectContent`, `UiSelectGroup`, `UiSelectItem`, `UiSelectItemText`, `UiSelectLabel`, `UiSelectScrollDownButton`, `UiSelectScrollUpButton`, `UiSelectSeparator`, `UiSelectTrigger`, `UiSelectValue`

The full API (props, events, slots) is the same as [shadcn-vue Select](https://www.shadcn-vue.com/docs/components/select); styles already use the UNU tokens.
