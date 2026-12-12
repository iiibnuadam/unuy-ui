# Change Diff

Perbandingan nilai sebelum dan sesudah per field, untuk detail log aktivitas atau riwayat perubahan.

<script setup>
const changes = [
  { field: 'Status', before: 'Draf', after: 'Dipublikasikan' },
  { field: 'Judul', before: 'Wisuda 2026', after: 'Wisuda Periode II 2026' },
  { field: 'Tanggal terbit', before: null, after: '13/12/2026 10.21' },
]
</script>

<Demo>
  <UiChangeDiff :changes="changes" class="w-full max-w-xl" />
</Demo>

```vue
<UiChangeDiff :changes="[{ field: 'Status', before: 'Draf', after: 'Dipublikasikan' }]" />
```

| Prop | Tipe | Default |
|---|---|---|
| `changes` | `{ field, before?, after? }[]` | — |
| `beforeLabel` / `afterLabel` | `string` | `'Sebelum'` / `'Sesudah'` |
| `emptyText` | `string` — untuk nilai kosong | `'—'` |
