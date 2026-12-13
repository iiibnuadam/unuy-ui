<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Native Select

The browser's own `<select>` with UNU styling.

<Demo>
<UiNativeSelect class="w-64">
  <UiNativeSelectOption value="">Pilih semester</UiNativeSelectOption>
  <UiNativeSelectOptGroup label="2025/2026">
    <UiNativeSelectOption value="20251">Ganjil</UiNativeSelectOption>
    <UiNativeSelectOption value="20252">Genap</UiNativeSelectOption>
  </UiNativeSelectOptGroup>
</UiNativeSelect>
</Demo>

```vue
<UiNativeSelect class="w-64">
  <UiNativeSelectOption value="">Pilih semester</UiNativeSelectOption>
  <UiNativeSelectOptGroup label="2025/2026">
    <UiNativeSelectOption value="20251">Ganjil</UiNativeSelectOption>
    <UiNativeSelectOption value="20252">Genap</UiNativeSelectOption>
  </UiNativeSelectOptGroup>
</UiNativeSelect>
```

::: warning Not used in UNUY
The browser draws its own option list, so it cannot follow the tokens. Use [`Select`](./select) for a normal choice and [`Combobox`](./combobox) when there are many options to search. This component is kept only so old code keeps working.
:::

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@unuy/vue/native-select'
```

Components: `UiNativeSelect`, `UiNativeSelectOptGroup`, `UiNativeSelectOption`

The full API (props, events, slots) is the same as [shadcn-vue Native Select](https://www.shadcn-vue.com/docs/components/native-select); styles already use the UNU tokens.
