<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Form

vee-validate + zod integration: `FormField` comes from vee-validate, the rest from this component. For config-driven forms use [`DynamicForm`](./dynamic-form).

<script setup>
import { toTypedSchema } from '@vee-validate/zod'
import { toast } from '@unuy/vue'
import { useForm, Field as FormField } from 'vee-validate'
import { z } from 'zod'
const { handleSubmit } = useForm({ validationSchema: toTypedSchema(z.object({ nim: z.string().min(8, 'NIM minimal 8 digit') })) })
const onSubmit = handleSubmit(values => toast.success('NIM ' + values.nim + ' tersimpan'))
</script>

<Demo>
<form class="w-full max-w-sm space-y-4" @submit="onSubmit">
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
<UiToaster rich-colors />
</Demo>

```vue
<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { toast } from '@unuy/vue'
import { useForm, Field as FormField } from 'vee-validate'
import { z } from 'zod'
const { handleSubmit } = useForm({ validationSchema: toTypedSchema(z.object({ nim: z.string().min(8, 'NIM minimal 8 digit') })) })
const onSubmit = handleSubmit(values => toast.success('NIM ' + values.nim + ' tersimpan'))
</script>

<template>
<form class="w-full max-w-sm space-y-4" @submit="onSubmit">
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
<UiToaster rich-colors />
</template>
```

```sh
pnpm add vee-validate @vee-validate/zod zod@3
```

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { FormControl, FormDescription, FormItem, FormLabel, FormMessage } from '@unuy/vue/form'
```

Components: `UiFormControl`, `UiFormDescription`, `UiFormItem`, `UiFormLabel`, `UiFormMessage`

The full API (props, events, slots) is the same as [shadcn-vue Form](https://www.shadcn-vue.com/docs/components/form); styles already use the UNU tokens.
