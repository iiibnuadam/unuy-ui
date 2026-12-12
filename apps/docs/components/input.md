<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Input

Input teks. Mendukung `v-model`, semua atribut `<input>`, dan `aria-invalid` untuk state error.

<Demo>
<div class="grid w-full max-w-sm gap-3">
  <UiInput placeholder="Nama lengkap" />
  <UiInput type="email" placeholder="email@unu-jogja.ac.id" />
  <UiInput aria-invalid="true" model-value="salah" />
  <UiInput disabled placeholder="Nonaktif" />
  <UiInput type="file" />
</div>
</Demo>

```vue
<div class="grid w-full max-w-sm gap-3">
  <UiInput placeholder="Nama lengkap" />
  <UiInput type="email" placeholder="email@unu-jogja.ac.id" />
  <UiInput aria-invalid="true" model-value="salah" />
  <UiInput disabled placeholder="Nonaktif" />
  <UiInput type="file" />
</div>
```

Pencarian dengan debounce: [`SearchInput`](./search-input). Prefix/suffix: [`InputGroup`](./input-group).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Input } from '@unuy/vue/input'
```

Komponen: `UiInput`

API lengkap (props, events, slots) sama dengan [shadcn-vue Input](https://www.shadcn-vue.com/docs/components/input); style sudah memakai token UNU.
