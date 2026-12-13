<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Table

Tabel HTML bergaya. Untuk data dengan sorting, pagination, freeze kolom, dan pilih baris pakai [`DataTable`](./data-table).

<Demo>
<UiTable class="max-w-lg">
  <UiTableCaption>Nilai semester ganjil</UiTableCaption>
  <UiTableHeader>
    <UiTableRow><UiTableHead>Kode</UiTableHead><UiTableHead>Mata kuliah</UiTableHead><UiTableHead class="text-right">Nilai</UiTableHead></UiTableRow>
  </UiTableHeader>
  <UiTableBody>
    <UiTableRow><UiTableCell>IF101</UiTableCell><UiTableCell>Algoritma</UiTableCell><UiTableCell class="text-right">A</UiTableCell></UiTableRow>
    <UiTableRow><UiTableCell>IF102</UiTableCell><UiTableCell>Basis Data</UiTableCell><UiTableCell class="text-right">B+</UiTableCell></UiTableRow>
  </UiTableBody>
  <UiTableFooter>
    <UiTableRow><UiTableCell colspan="2">IPS</UiTableCell><UiTableCell class="text-right">3,65</UiTableCell></UiTableRow>
  </UiTableFooter>
</UiTable>
</Demo>

```vue
<UiTable class="max-w-lg">
  <UiTableCaption>Nilai semester ganjil</UiTableCaption>
  <UiTableHeader>
    <UiTableRow><UiTableHead>Kode</UiTableHead><UiTableHead>Mata kuliah</UiTableHead><UiTableHead class="text-right">Nilai</UiTableHead></UiTableRow>
  </UiTableHeader>
  <UiTableBody>
    <UiTableRow><UiTableCell>IF101</UiTableCell><UiTableCell>Algoritma</UiTableCell><UiTableCell class="text-right">A</UiTableCell></UiTableRow>
    <UiTableRow><UiTableCell>IF102</UiTableCell><UiTableCell>Basis Data</UiTableCell><UiTableCell class="text-right">B+</UiTableCell></UiTableRow>
  </UiTableBody>
  <UiTableFooter>
    <UiTableRow><UiTableCell colspan="2">IPS</UiTableCell><UiTableCell class="text-right">3,65</UiTableCell></UiTableRow>
  </UiTableFooter>
</UiTable>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@unuy/vue/table'
```

Komponen: `UiTable`, `UiTableBody`, `UiTableCaption`, `UiTableCell`, `UiTableEmpty`, `UiTableFooter`, `UiTableHead`, `UiTableHeader`, `UiTableRow`

API lengkap (props, events, slots) sama dengan [shadcn-vue Table](https://www.shadcn-vue.com/docs/components/table); style sudah memakai token UNU.
