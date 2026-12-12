<script setup lang="ts">
import { Download, TriangleAlert } from "@lucide/vue"
import { ref, watch } from "vue"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FileUpload } from "@/components/ui/file-upload"

/**
 * "Import data" dialog: download template, pick an Excel/CSV file, upload with progress.
 * Emits `upload(file)`; you parse/validate and then show the review (e.g. DataTable with `rowClass`).
 */
const props = withDefaults(defineProps<{
  title?: string
  description?: string
  /** Link to the template file; hidden when not set. */
  templateHref?: string
  templateLabel?: string
  accept?: string
  maxSizeMb?: number
  /** Upload progress 0–100 while `loading`. */
  progress?: number
  loading?: boolean
  error?: string | null
  /** Notes shown in a warning box (e.g. "Kolom NIM wajib diisi"). */
  notes?: string[]
  submitLabel?: string
  cancelLabel?: string
}>(), {
  title: "Import Data",
  description: "Unggah file Excel sesuai template.",
  templateLabel: "Unduh template",
  accept: ".xlsx,.xls,.csv",
  maxSizeMb: 10,
  submitLabel: "Import",
  cancelLabel: "Batalkan",
})

const emit = defineEmits<{ upload: [file: File] }>()
const open = defineModel<boolean>("open", { default: false })
const files = ref<(File | string)[]>([])
watch(open, (v) => { if (!v) files.value = [] })

function submit() {
  const f = files.value[0]
  if (f instanceof File) emit("upload", f)
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent class="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{{ title }}</DialogTitle>
        <DialogDescription>{{ description }}</DialogDescription>
      </DialogHeader>

      <a v-if="templateHref" :href="templateHref" download class="text-primary inline-flex items-center gap-1.5 text-sm font-semibold hover:underline">
        <Download class="size-4" /> {{ templateLabel }}
      </a>

      <div v-if="notes?.length" class="border-warning/30 bg-warning/15 text-warning-foreground dark:text-warning flex gap-2 rounded-lg border p-3 text-xs">
        <TriangleAlert class="size-4 shrink-0" aria-hidden="true" />
        <ul class="list-disc space-y-0.5 ps-4"><li v-for="n in notes" :key="n">{{ n }}</li></ul>
      </div>

      <FileUpload
        v-model="files"
        :accept="accept"
        :max-size-mb="maxSizeMb"
        :hint="`Excel atau CSV, maks ${maxSizeMb}MB`"
        :progress="loading && progress !== undefined ? [progress] : undefined"
        :file-errors="error ? [error] : undefined"
        :disabled="loading"
      />

      <DialogFooter>
        <Button variant="outline" size="sm" :disabled="loading" @click="open = false">{{ cancelLabel }}</Button>
        <Button size="sm" :disabled="!files.length" :loading="loading" @click="submit">{{ submitLabel }}</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
