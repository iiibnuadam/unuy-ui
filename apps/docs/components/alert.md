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

`variant`: `'default' | 'success' | 'warning' | 'info' | 'destructive'`.
