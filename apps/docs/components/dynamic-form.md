# Dynamic Form

A form built from a field list + a zod schema. Good for add/edit dialogs: an agent only writes the config.

::: code-group

```bash [pnpm]
pnpm add vee-validate @vee-validate/zod zod@3
```

```bash [npm]
npm i vee-validate @vee-validate/zod zod@3
```

```bash [yarn]
yarn add vee-validate @vee-validate/zod zod@3
```

```bash [bun]
bun add vee-validate @vee-validate/zod zod@3
```

:::

<script setup>
import { z } from 'zod'
import { toast } from 'vue-sonner'
const schema = z.object({
  name: z.string().min(3, 'Minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  prodi: z.string({ required_error: 'Pilih program studi' }),
  entryDate: z.string({ required_error: 'Wajib diisi' }),
  active: z.boolean().optional(),
})
const fields = [
  { name: 'name', type: 'text', label: 'Nama lengkap' },
  { name: 'email', type: 'email', label: 'Email' },
  { name: 'prodi', type: 'select', label: 'Program studi', options: [{ value: 'if', label: 'Informatika' }, { value: 'ak', label: 'Akuntansi' }] },
  { name: 'entryDate', type: 'date', label: 'Tanggal masuk' },
  { name: 'active', type: 'switch', label: 'Mahasiswa aktif', colSpan: 2 },
]
</script>

<Demo>
  <div class="w-full">
    <UiDynamicForm :fields="fields" :schema="schema" :columns="2" @submit="(v) => toast.success(JSON.stringify(v))" />
    <UiToaster />
  </div>
</Demo>

```vue
<script setup lang="ts">
import type { FieldConfig } from '@unuy/vue/dynamic-form'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(3, 'Minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  prodi: z.string({ required_error: 'Pilih program studi' }),
  entryDate: z.string(),
  active: z.boolean().optional(),
})

const fields: FieldConfig[] = [
  { name: 'name', type: 'text', label: 'Nama lengkap' },
  { name: 'email', type: 'email', label: 'Email' },
  { name: 'prodi', type: 'select', label: 'Program studi', options: prodiOptions },
  { name: 'entryDate', type: 'date', label: 'Tanggal masuk' },
  { name: 'active', type: 'switch', label: 'Mahasiswa aktif', colSpan: 2 },
]
</script>

<template>
  <UiDynamicForm :fields="fields" :schema="schema" :initial-values="student" :columns="2" :loading="saving" @submit="save" @cancel="open = false" />
</template>
```

## Field types

`text` `email` `number` `password` `tel` `url` `time` `textarea` `select` `multiselect` `radio` `checkbox` `switch` `date` `file` `richtext` `custom`

`custom` renders the slot `field-<name>` with `{ field, value, handleChange, errors }`.

## FieldConfig

| Key | Description |
|---|---|
| `name`, `type` | required |
| `label`, `description`, `placeholder`, `disabled` | |
| `options` | for `select` / `multiselect` / `radio` |
| `colSpan` | `2` = full width in a 2-column layout |
| `rows` | `textarea` |
| `accept`, `multiple` | `file` |
| `showIf(values)` | show conditionally |

## Props

`fields`, `schema`, `initialValues`, `columns` (1/2), `submitText`, `cancelText`, `hideActions`, `loading`. Emits `submit(values)`, `cancel`. Slot `actions` for your own buttons. The `ref` exposes `form` (vee-validate).
