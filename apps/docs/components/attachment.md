<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Attachment

Kartu lampiran file dengan status unggah (`idle`, `uploading`, `processing`, `error`, `done`).

<script setup>
import { FileText, X } from '@lucide/vue'
</script>

<Demo>
<UiAttachmentGroup>
  <UiAttachment>
    <UiAttachmentMedia variant="icon"><FileText /></UiAttachmentMedia>
    <UiAttachmentContent>
      <UiAttachmentTitle>KRS-2025-ganjil.pdf</UiAttachmentTitle>
      <UiAttachmentDescription>240 KB</UiAttachmentDescription>
    </UiAttachmentContent>
    <UiAttachmentActions><UiAttachmentAction aria-label="Hapus"><X /></UiAttachmentAction></UiAttachmentActions>
  </UiAttachment>
  <UiAttachment state="error">
    <UiAttachmentMedia variant="icon"><FileText /></UiAttachmentMedia>
    <UiAttachmentContent>
      <UiAttachmentTitle>transkrip.pdf</UiAttachmentTitle>
      <UiAttachmentDescription>Gagal diunggah</UiAttachmentDescription>
    </UiAttachmentContent>
  </UiAttachment>
</UiAttachmentGroup>
</Demo>

```vue
<script setup lang="ts">
import { FileText, X } from '@lucide/vue'
</script>

<template>
<UiAttachmentGroup>
  <UiAttachment>
    <UiAttachmentMedia variant="icon"><FileText /></UiAttachmentMedia>
    <UiAttachmentContent>
      <UiAttachmentTitle>KRS-2025-ganjil.pdf</UiAttachmentTitle>
      <UiAttachmentDescription>240 KB</UiAttachmentDescription>
    </UiAttachmentContent>
    <UiAttachmentActions><UiAttachmentAction aria-label="Hapus"><X /></UiAttachmentAction></UiAttachmentActions>
  </UiAttachment>
  <UiAttachment state="error">
    <UiAttachmentMedia variant="icon"><FileText /></UiAttachmentMedia>
    <UiAttachmentContent>
      <UiAttachmentTitle>transkrip.pdf</UiAttachmentTitle>
      <UiAttachmentDescription>Gagal diunggah</UiAttachmentDescription>
    </UiAttachmentContent>
  </UiAttachment>
</UiAttachmentGroup>
</template>
```

Untuk area drag & drop pakai [`FileUpload`](./file-upload).

## Import

Nuxt: auto-import, cukup pakai tag `Ui*`. Vue:

```ts
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle } from '@unuy/vue/attachment'
```

Komponen: `UiAttachment`, `UiAttachmentAction`, `UiAttachmentActions`, `UiAttachmentContent`, `UiAttachmentDescription`, `UiAttachmentGroup`, `UiAttachmentMedia`, `UiAttachmentTitle`, `UiAttachmentTrigger`

API lengkap (props, events, slots) sama dengan [shadcn-vue Attachment](https://www.shadcn-vue.com/docs/components/attachment); style sudah memakai token UNU.
