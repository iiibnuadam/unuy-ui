<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Trace

A trail of process steps (e.g. an AI agent's steps or the status history of a request).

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

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Trace, TraceDescription, TraceLine, TraceTitle } from '@unuy/vue/trace'
```

Components: `UiTrace`, `UiTraceCollapsible`, `UiTraceCollapsibleContent`, `UiTraceCollapsibleTrigger`, `UiTraceDescription`, `UiTraceIcon`, `UiTraceLine`, `UiTraceTitle`

The full API (props, events, slots) is the same as [shadcn-vue Trace](https://www.shadcn-vue.com/docs/components/trace); styles already use the UNU tokens.
