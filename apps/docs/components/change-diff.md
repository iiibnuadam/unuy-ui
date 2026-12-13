# Change Diff

Before and after values per field, for an activity log entry or change history.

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

| Prop | Type | Default |
|---|---|---|
| `changes` | `{ field, before?, after? }[]` | — |
| `beforeLabel` / `afterLabel` | `string` | `'Sebelum'` / `'Sesudah'` |
| `emptyText` | `string` — for empty values | `'—'` |
