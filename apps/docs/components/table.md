<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Table

A styled HTML table. For data with sorting, pagination, frozen columns and row selection use [`DataTable`](./data-table).

<Demo>
<div class="bg-card w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xs">
  <UiTable>
    <UiTableHeader>
      <UiTableRow><UiTableHead>Kode</UiTableHead><UiTableHead>Mata kuliah</UiTableHead><UiTableHead>SKS</UiTableHead><UiTableHead class="text-right">Nilai</UiTableHead></UiTableRow>
    </UiTableHeader>
    <UiTableBody>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF101</UiTableCell><UiTableCell>Algoritma dan Pemrograman</UiTableCell><UiTableCell>3</UiTableCell><UiTableCell class="text-right"><UiBadge variant="success" size="sm">A</UiBadge></UiTableCell></UiTableRow>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF102</UiTableCell><UiTableCell>Basis Data</UiTableCell><UiTableCell>3</UiTableCell><UiTableCell class="text-right"><UiBadge variant="info" size="sm">B+</UiBadge></UiTableCell></UiTableRow>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF103</UiTableCell><UiTableCell>Struktur Data</UiTableCell><UiTableCell>2</UiTableCell><UiTableCell class="text-right"><UiBadge variant="warning" size="sm">B</UiBadge></UiTableCell></UiTableRow>
    </UiTableBody>
    <UiTableFooter>
      <UiTableRow><UiTableCell colspan="3">IPS</UiTableCell><UiTableCell class="text-right">3,65</UiTableCell></UiTableRow>
    </UiTableFooter>
  </UiTable>
</div>
</Demo>

```vue
<div class="bg-card w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xs">
  <UiTable>
    <UiTableHeader>
      <UiTableRow><UiTableHead>Kode</UiTableHead><UiTableHead>Mata kuliah</UiTableHead><UiTableHead>SKS</UiTableHead><UiTableHead class="text-right">Nilai</UiTableHead></UiTableRow>
    </UiTableHeader>
    <UiTableBody>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF101</UiTableCell><UiTableCell>Algoritma dan Pemrograman</UiTableCell><UiTableCell>3</UiTableCell><UiTableCell class="text-right"><UiBadge variant="success" size="sm">A</UiBadge></UiTableCell></UiTableRow>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF102</UiTableCell><UiTableCell>Basis Data</UiTableCell><UiTableCell>3</UiTableCell><UiTableCell class="text-right"><UiBadge variant="info" size="sm">B+</UiBadge></UiTableCell></UiTableRow>
      <UiTableRow><UiTableCell class="text-primary font-mono font-semibold">IF103</UiTableCell><UiTableCell>Struktur Data</UiTableCell><UiTableCell>2</UiTableCell><UiTableCell class="text-right"><UiBadge variant="warning" size="sm">B</UiBadge></UiTableCell></UiTableRow>
    </UiTableBody>
    <UiTableFooter>
      <UiTableRow><UiTableCell colspan="3">IPS</UiTableCell><UiTableCell class="text-right">3,65</UiTableCell></UiTableRow>
    </UiTableFooter>
  </UiTable>
</div>
```

The table has no frame of its own, so it fits inside a `Card`. On a page, wrap it in `bg-card overflow-hidden rounded-xl border` as in the demo (the same look as `DataTable`). The header already has a `bg-muted` background and uppercase column names. For a full table page with status tiles and filters see the [Table](/blocks/table) block.

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@unuy/vue/table'
```

Components: `UiTable`, `UiTableBody`, `UiTableCaption`, `UiTableCell`, `UiTableEmpty`, `UiTableFooter`, `UiTableHead`, `UiTableHeader`, `UiTableRow`

The full API (props, events, slots) is the same as [shadcn-vue Table](https://www.shadcn-vue.com/docs/components/table); styles already use the UNU tokens.
