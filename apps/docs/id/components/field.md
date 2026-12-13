<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Field

Susunan label, input, deskripsi, dan pesan error. Dipakai untuk form tanpa vee-validate; dengan vee-validate pakai [`Form`](./form) atau [`DynamicForm`](./dynamic-form).

<Demo>
<UiFieldSet class="w-full max-w-md">
  <UiFieldLegend>Data diri</UiFieldLegend>
  <UiFieldGroup>
    <UiField>
      <UiFieldLabel for="f-nama">Nama lengkap</UiFieldLabel>
      <UiInput id="f-nama" placeholder="Sesuai ijazah" />
    </UiField>
    <UiField data-invalid="true">
      <UiFieldLabel for="f-email">Email</UiFieldLabel>
      <UiInput id="f-email" model-value="ahmad@" aria-invalid="true" />
      <UiFieldError>Format email tidak valid</UiFieldError>
    </UiField>
    <UiField orientation="horizontal">
      <UiSwitch id="f-notif" />
      <UiFieldLabel for="f-notif">Kirim notifikasi lewat email</UiFieldLabel>
    </UiField>
  </UiFieldGroup>
</UiFieldSet>
</Demo>

```vue
<UiFieldSet class="w-full max-w-md">
  <UiFieldLegend>Data diri</UiFieldLegend>
  <UiFieldGroup>
    <UiField>
      <UiFieldLabel for="f-nama">Nama lengkap</UiFieldLabel>
      <UiInput id="f-nama" placeholder="Sesuai ijazah" />
    </UiField>
    <UiField data-invalid="true">
      <UiFieldLabel for="f-email">Email</UiFieldLabel>
      <UiInput id="f-email" model-value="ahmad@" aria-invalid="true" />
      <UiFieldError>Format email tidak valid</UiFieldError>
    </UiField>
    <UiField orientation="horizontal">
      <UiSwitch id="f-notif" />
      <UiFieldLabel for="f-notif">Kirim notifikasi lewat email</UiFieldLabel>
    </UiField>
  </UiFieldGroup>
</UiFieldSet>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@unuy/vue/field'
```

Komponen: `UiField`, `UiFieldContent`, `UiFieldDescription`, `UiFieldError`, `UiFieldGroup`, `UiFieldLabel`, `UiFieldLegend`, `UiFieldSeparator`, `UiFieldSet`, `UiFieldTitle`

API lengkap (props, events, slots) sama dengan [shadcn-vue Field](https://www.shadcn-vue.com/docs/components/field); style sudah memakai token UNU.
