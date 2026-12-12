<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Form

Integrasi vee-validate + zod: `FormField` dari vee-validate, sisanya komponen ini. Untuk form berbasis konfigurasi pakai [`DynamicForm`](./dynamic-form).

```vue
<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm, Field as FormField } from 'vee-validate'
import { z } from 'zod'
const { handleSubmit } = useForm({ validationSchema: toTypedSchema(z.object({ nim: z.string().min(8, 'NIM minimal 8 digit') })) })
const onSubmit = handleSubmit(values => console.log(values))
</script>

<template>
<form class="space-y-4" @submit="onSubmit">
  <FormField v-slot="{ componentField }" name="nim">
    <UiFormItem>
      <UiFormLabel>NIM</UiFormLabel>
      <UiFormControl><UiInput v-bind="componentField" /></UiFormControl>
      <UiFormDescription>Nomor induk mahasiswa.</UiFormDescription>
      <UiFormMessage />
    </UiFormItem>
  </FormField>
  <UiButton type="submit">Simpan</UiButton>
</form>
</template>
```

```sh
pnpm add vee-validate @vee-validate/zod zod@3
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { FormControl, FormDescription, FormItem, FormLabel, FormMessage } from '@unuy/vue/form'
```

Komponen: `UiFormControl`, `UiFormDescription`, `UiFormItem`, `UiFormLabel`, `UiFormMessage`

API lengkap (props, events, slots) sama dengan [shadcn-vue Form](https://www.shadcn-vue.com/docs/components/form); style sudah memakai token UNU.
