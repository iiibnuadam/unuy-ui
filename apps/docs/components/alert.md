# Alert

<script setup>
import { CircleCheck, Info, TriangleAlert, CircleX } from '@lucide/vue'
</script>

<Demo>
  <div class="grid w-full gap-3">
    <UiAlert variant="success"><CircleCheck /><UiAlertTitle>Berhasil</UiAlertTitle><UiAlertDescription>Data tersimpan.</UiAlertDescription></UiAlert>
    <UiAlert variant="warning"><TriangleAlert /><UiAlertTitle>Perhatian</UiAlertTitle><UiAlertDescription>Periode akademik akan berakhir 3 hari lagi.</UiAlertDescription></UiAlert>
    <UiAlert variant="info"><Info /><UiAlertTitle>Info</UiAlertTitle><UiAlertDescription>Sinkronisasi berjalan di latar belakang.</UiAlertDescription></UiAlert>
    <UiAlert variant="destructive"><CircleX /><UiAlertTitle>Gagal</UiAlertTitle><UiAlertDescription>Tidak dapat terhubung ke server.</UiAlertDescription></UiAlert>
  </div>
</Demo>

```vue
<UiAlert variant="success">
  <CircleCheck />
  <UiAlertTitle>Berhasil</UiAlertTitle>
  <UiAlertDescription>Data tersimpan.</UiAlertDescription>
</UiAlert>
```

## Solid, outline, pill, dismiss, actions

<Demo>
  <div class="grid w-full gap-3">
    <UiAlert variant="success" appearance="solid"><CircleCheck /><UiAlertTitle>Unggah berhasil</UiAlertTitle><UiAlertDescription>laporan.xlsx sudah diunggah.</UiAlertDescription></UiAlert>
    <UiAlert variant="info" appearance="outline" dismissible><Info /><UiAlertTitle>Versi baru dipublikasikan</UiAlertTitle><UiAlertDescription>Muat ulang untuk melihat perubahan.</UiAlertDescription></UiAlert>
    <UiAlert variant="success" appearance="solid" shape="pill"><UiAlertTitle>Tersimpan</UiAlertTitle></UiAlert>
    <UiAlert variant="success">
      <Info /><UiAlertTitle>Aktifkan notifikasi?</UiAlertTitle>
      <UiAlertDescription>Notifikasi dapat dimatikan kapan saja di Pengaturan.</UiAlertDescription>
      <template #actions><UiButton variant="link" size="xs" class="px-0">Pelajari</UiButton><UiButton variant="link" size="xs" class="px-0">Izinkan</UiButton></template>
    </UiAlert>
  </div>
</Demo>

```vue
<UiAlert variant="info" appearance="outline" dismissible @dismiss="seen = true">…</UiAlert>
<UiAlert variant="success" appearance="solid" shape="pill"><UiAlertTitle>Tersimpan</UiAlertTitle></UiAlert>
```

| Prop | Values | Default |
|---|---|---|
| `variant` | `'default' \| 'success' \| 'warning' \| 'info' \| 'destructive'` | `'default'` |
| `appearance` | `'soft'` (light background) \| `'solid'` (filled) \| `'outline'` (white, colored icon) | `'soft'` |
| `shape` | `'rounded' \| 'pill'` | `'rounded'` |
| `dismissible` | `boolean` — close button, emits `dismiss` | `false` |
| `v-model:open` | `boolean` | `true` |
| `dismissLabel` | `string` | `'Tutup'` |

Slot `actions`: links/buttons under the description.
