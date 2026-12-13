<!-- AUTO-GENERATED from scripts/base-docs*.mjs — edit there -->

# Attachment

A file attachment card with an upload status (`idle`, `uploading`, `processing`, `error`, `done`).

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

For a drag & drop area use [`FileUpload`](./file-upload).

## Import

Nuxt: auto-imported, just use the `Ui*` tags. Vue:

```ts
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle } from '@unuy/vue/attachment'
```

Components: `UiAttachment`, `UiAttachmentAction`, `UiAttachmentActions`, `UiAttachmentContent`, `UiAttachmentDescription`, `UiAttachmentGroup`, `UiAttachmentMedia`, `UiAttachmentTitle`, `UiAttachmentTrigger`

The full API (props, events, slots) is the same as [shadcn-vue Attachment](https://www.shadcn-vue.com/docs/components/attachment); styles already use the UNU tokens.
