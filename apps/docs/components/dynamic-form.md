# Dynamic Form

Form dari daftar field + skema zod. Cocok untuk dialog tambah/ubah — agent cukup menulis config.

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

## Tipe field

`text` `email` `number` `password` `tel` `url` `time` `textarea` `select` `multiselect` `radio` `checkbox` `switch` `date` `file` `richtext` `custom`

`custom` merender slot `field-<name>` dengan `{ field, value, handleChange, errors }`.

## FieldConfig

| Key | Keterangan |
|---|---|
| `name`, `type` | wajib |
| `label`, `description`, `placeholder`, `disabled` | |
| `options` | untuk `select` / `multiselect` / `radio` |
| `colSpan` | `2` = lebar penuh di layout 2 kolom |
| `rows` | `textarea` |
| `accept`, `multiple` | `file` |
| `showIf(values)` | tampil kondisional |

## Props

`fields`, `schema`, `initialValues`, `columns` (1/2), `submitText`, `cancelText`, `hideActions`, `loading`. Emit `submit(values)`, `cancel`. Slot `actions` untuk tombol sendiri. `ref` mengekspos `form` (vee-validate).
