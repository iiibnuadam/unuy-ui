<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Field

Lays out a label, input, description and error message. For forms without vee-validate; with vee-validate use [`Form`](./form) or [`DynamicForm`](./dynamic-form).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@unuy/vue/field'
```

Components: `UiField`, `UiFieldContent`, `UiFieldDescription`, `UiFieldError`, `UiFieldGroup`, `UiFieldLabel`, `UiFieldLegend`, `UiFieldSeparator`, `UiFieldSet`, `UiFieldTitle`

The full API (props, events, slots) is the same as [shadcn-vue Field](https://www.shadcn-vue.com/docs/components/field); styles already use the UNU tokens.
