<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Native Select

`<select>` bawaan browser dengan gaya UNU.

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

::: warning Tidak dipakai di UNUY
Dropdown bawaan browser tidak bisa mengikuti token (daftar opsinya digambar browser). Pakai [`Select`](./select) untuk pilihan biasa, [`Combobox`](./combobox) kalau opsinya banyak dan perlu dicari. Komponen ini hanya disimpan supaya kode lama tetap jalan.
:::

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@unuy/vue/native-select'
```

Komponen: `UiNativeSelect`, `UiNativeSelectOptGroup`, `UiNativeSelectOption`

API lengkap (props, events, slots) sama dengan [shadcn-vue Native Select](https://www.shadcn-vue.com/docs/components/native-select); style sudah memakai token UNU.
