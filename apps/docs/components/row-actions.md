# Row Actions

The ⋯ menu on each table row. `destructive` actions are separated and red.

<script setup>
import { Eye, Pencil, Trash2 } from '@lucide/vue'
import { toast } from 'vue-sonner'
const actions = [
  { label: 'Detail', icon: Eye, onSelect: () => toast('Detail') },
  { label: 'Ubah', icon: Pencil, onSelect: () => toast('Ubah') },
  { label: 'Hapus', icon: Trash2, variant: 'destructive', onSelect: () => toast.error('Hapus') },
]
</script>

<Demo center>
  <UiRowActions :actions="actions" />
  <UiToaster />
</Demo>

```vue
<script setup lang="ts">
import type { RowAction } from '@unuy/vue/row-actions'
import { Eye, Pencil, Trash2 } from '@lucide/vue'

const actions = (row: Student): RowAction[] => [
  { label: 'Detail', icon: Eye, onSelect: () => openDetail(row) },
  { label: 'Ubah', icon: Pencil, onSelect: () => openEdit(row) },
  { label: 'Hapus', icon: Trash2, variant: 'destructive', onSelect: () => remove(row) },
]
</script>

<template>
  <UiRowActions :actions="actions(row)" />
</template>
```

In a `DataTable` column: `cell: ({ row }) => h(RowActions, { actions: actions(row.original) })`.
