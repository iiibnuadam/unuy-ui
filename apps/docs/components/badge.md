# Badge

Label status. Ukuran dan bentuk mengikuti Figma UNU DS: tinggi 18 / 28 / 38px, sudut `rounded-md` atau `pill`.

<Demo center>
  <UiBadge>Default</UiBadge>
  <UiBadge variant="soft">Soft</UiBadge>
  <UiBadge variant="secondary">Draft</UiBadge>
  <UiBadge variant="success">Aktif</UiBadge>
  <UiBadge variant="warning">Menunggu</UiBadge>
  <UiBadge variant="info">Info</UiBadge>
  <UiBadge variant="destructive">Ditolak</UiBadge>
  <UiBadge variant="outline">Outline</UiBadge>
</Demo>

```vue
<UiBadge variant="success">Aktif</UiBadge>
```

## Ukuran dan bentuk

<Demo center>
  <UiBadge size="sm">Small</UiBadge>
  <UiBadge>Default</UiBadge>
  <UiBadge size="lg">Large</UiBadge>
  <UiBadge size="sm" shape="pill" variant="soft">Small</UiBadge>
  <UiBadge shape="pill" variant="soft">Default</UiBadge>
  <UiBadge size="lg" shape="pill" variant="soft">Large</UiBadge>
</Demo>

```vue
<UiBadge size="sm" shape="pill" variant="soft">Baru</UiBadge>
```

| Prop | Nilai | Default |
|---|---|---|
| `variant` | `'default' \| 'soft' \| 'secondary' \| 'success' \| 'warning' \| 'info' \| 'destructive' \| 'outline'` | `'default'` |
| `size` | `'sm' \| 'default' \| 'lg'` (18 / 28 / 38px) | `'default'` |
| `shape` | `'rounded' \| 'pill'` | `'rounded'` |

Di dalam tabel padat pakai `size="sm"`.
