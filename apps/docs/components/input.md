<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Input

A text input. Supports `v-model`, every `<input>` attribute and `aria-invalid` for the error state.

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

Debounced search: [`SearchInput`](./search-input). Prefix/suffix: [`InputGroup`](./input-group).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Input } from '@unuy/vue/input'
```

Components: `UiInput`

The full API (props, events, slots) is the same as [shadcn-vue Input](https://www.shadcn-vue.com/docs/components/input); styles already use the UNU tokens.
