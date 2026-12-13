<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Trace

Jejak langkah proses (mis. langkah agent AI atau riwayat status pengajuan).

<Demo>
<UiTrace class="w-full max-w-md">
  <UiTraceLine>
    <UiTraceTitle>Pengajuan dikirim</UiTraceTitle>
    <UiTraceDescription>Senin, 09.12</UiTraceDescription>
  </UiTraceLine>
  <UiTraceLine status="running">
    <UiTraceTitle>Diverifikasi oleh BAAK</UiTraceTitle>
    <UiTraceDescription>Sedang diproses</UiTraceDescription>
  </UiTraceLine>
  <UiTraceLine status="pending">
    <UiTraceTitle>Disetujui</UiTraceTitle>
  </UiTraceLine>
</UiTrace>
</Demo>

```vue
<UiTrace class="w-full max-w-md">
  <UiTraceLine>
    <UiTraceTitle>Pengajuan dikirim</UiTraceTitle>
    <UiTraceDescription>Senin, 09.12</UiTraceDescription>
  </UiTraceLine>
  <UiTraceLine status="running">
    <UiTraceTitle>Diverifikasi oleh BAAK</UiTraceTitle>
    <UiTraceDescription>Sedang diproses</UiTraceDescription>
  </UiTraceLine>
  <UiTraceLine status="pending">
    <UiTraceTitle>Disetujui</UiTraceTitle>
  </UiTraceLine>
</UiTrace>
```

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Trace, TraceDescription, TraceLine, TraceTitle } from '@unuy/vue/trace'
```

Komponen: `UiTrace`, `UiTraceCollapsible`, `UiTraceCollapsibleContent`, `UiTraceCollapsibleTrigger`, `UiTraceDescription`, `UiTraceIcon`, `UiTraceLine`, `UiTraceTitle`

API lengkap (props, events, slots) sama dengan [shadcn-vue Trace](https://www.shadcn-vue.com/docs/components/trace); style sudah memakai token UNU.
