<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Table

Tabel HTML bergaya. Untuk data dengan sorting, pagination, freeze kolom, dan pilih baris pakai [`DataTable`](./data-table).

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

Tabel tidak punya bingkai sendiri supaya bisa diletakkan di dalam `Card`. Di halaman, bungkus dengan `bg-card overflow-hidden rounded-xl border` seperti contoh (gaya yang sama dengan `DataTable`). Header sudah berlatar `bg-muted` dengan nama kolom huruf besar. Halaman tabel lengkap dengan kotak status dan filter: block [Table](/id/blocks/table).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@unuy/vue/table'
```

Komponen: `UiTable`, `UiTableBody`, `UiTableCaption`, `UiTableCell`, `UiTableEmpty`, `UiTableFooter`, `UiTableHead`, `UiTableHeader`, `UiTableRow`

API lengkap (props, events, slots) sama dengan [shadcn-vue Table](https://www.shadcn-vue.com/docs/components/table); style sudah memakai token UNU.
