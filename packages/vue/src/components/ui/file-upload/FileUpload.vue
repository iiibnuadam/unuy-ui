<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { CircleCheck, FileText, Trash2, TriangleAlert, Upload } from "@lucide/vue"
import { cn } from "cn"
import { computed, onBeforeUnmount, ref, watch } from "vue"
import { Button } from "@/components/ui/button"

const props = withDefaults(defineProps<{
  /** Native `accept`, e.g. "image/*,.pdf". */
  accept?: string
  /** Max size per file in MB. */
  maxSizeMb?: number
  multiple?: boolean
  disabled?: boolean
  hint?: string
  /** Dropzone text before the browse link. */
  label?: string
  browseLabel?: string
  /** Maximum number of files (with `multiple`). */
  maxFiles?: number
  /** Upload progress per file, same order as the model (0–100). 100 shows a check. */
  progress?: (number | undefined)[]
  /** Error per file, same order as the model; the row turns red. */
  fileErrors?: (string | undefined)[]
  invalid?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  maxSizeMb: 5,
  hint: "PNG, JPG atau PDF, maks 5MB",
  label: "Seret file Anda ke sini atau",
  browseLabel: "Telusuri",
})

const emit = defineEmits<{ error: [message: string] }>()

/** Selected files. Existing files from the server can be passed as URL strings. */
const model = defineModel<(File | string)[]>({ default: () => [] })

const input = ref<HTMLInputElement>()
const dragging = ref(false)
const error = ref("")
const previews = ref<string[]>([])

watch(model, (files) => {
  previews.value.forEach(u => u.startsWith("blob:") && URL.revokeObjectURL(u))
  previews.value = files.map(f => typeof f === "string" ? f : f.type.startsWith("image/") ? URL.createObjectURL(f) : "")
}, { immediate: true })
onBeforeUnmount(() => previews.value.forEach(u => u.startsWith("blob:") && URL.revokeObjectURL(u)))

const items = computed(() => model.value.map((f, i) => ({
  name: typeof f === "string" ? decodeURIComponent(f.split("/").pop()?.split("?")[0] ?? f) : f.name,
  size: typeof f === "string" ? "" : f.size < 1024 * 1024 ? `${Math.max(1, Math.round(f.size / 1024))} KB` : `${(f.size / 1024 / 1024).toFixed(1)} MB`,
  preview: previews.value[i],
})))

function add(list: FileList | null | undefined) {
  if (!list || props.disabled) return
  error.value = ""
  const ok: File[] = []
  for (const file of Array.from(list)) {
    if (file.size > props.maxSizeMb * 1024 * 1024) {
      error.value = `${file.name} melebihi batas ${props.maxSizeMb}MB`
      emit("error", error.value)
      continue
    }
    ok.push(file)
  }
  let next = props.multiple ? [...model.value, ...ok] : ok.slice(0, 1)
  if (props.maxFiles && next.length > props.maxFiles) {
    error.value = `Maksimal ${props.maxFiles} file`
    emit("error", error.value)
    next = next.slice(0, props.maxFiles)
  }
  model.value = next
  if (input.value) input.value.value = ""
}

function remove(index: number) {
  model.value = model.value.filter((_, i) => i !== index)
}
</script>

<template>
  <div data-slot="file-upload" :class="cn('space-y-2', props.class)">
    <label
      v-if="(multiple && (!maxFiles || model.length < maxFiles)) || !model.length"
      :class="cn(
        'border-input bg-background hover:border-primary hover:bg-accent/40 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-5 py-8 text-center transition-colors',
        dragging && 'border-primary bg-accent/40',
        disabled && 'pointer-events-none opacity-50',
        (error || invalid) && 'border-destructive',
      )"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="dragging = false; add($event.dataTransfer?.files)"
    >
      <input ref="input" type="file" class="sr-only" :accept="accept" :multiple="multiple" :disabled="disabled" @change="add(($event.target as HTMLInputElement).files)">
      <Upload class="text-primary size-8" aria-hidden="true" />
      <span class="text-sm font-medium">{{ label }} <span class="text-primary underline underline-offset-2">{{ browseLabel }}</span></span>
      <span class="text-muted-foreground text-xs">{{ hint }}</span>
    </label>

    <ul v-if="items.length" class="space-y-2">
      <li v-for="(item, i) in items" :key="i" class="bg-card flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border p-2.5" :class="fileErrors?.[i] && 'border-destructive/50'">
        <img v-if="item.preview" :src="item.preview" alt="" class="bg-muted size-10 rounded-md object-cover">
        <div v-else class="bg-muted text-muted-foreground flex size-10 items-center justify-center rounded-md">
          <FileText class="size-5" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium" :class="fileErrors?.[i] && 'text-destructive'">{{ item.name }}</p>
          <p v-if="fileErrors?.[i]" class="text-destructive text-xs">{{ fileErrors[i] }}</p>
          <p v-else-if="item.size" class="text-muted-foreground text-xs">{{ item.size }}</p>
        </div>
        <TriangleAlert v-if="fileErrors?.[i]" class="text-destructive size-4" aria-hidden="true" />
        <CircleCheck v-else-if="progress?.[i] === 100" class="text-success size-4" aria-label="Selesai" />
        <Button type="button" variant="ghost" size="icon-sm" :aria-label="`Hapus ${item.name}`" :disabled="disabled" @click="remove(i)">
          <Trash2 />
        </Button>
        <div v-if="progress?.[i] !== undefined && progress[i] !== 100" class="flex w-full items-center gap-3">
          <div class="bg-muted h-1.5 flex-1 overflow-hidden rounded-full" role="progressbar" :aria-valuenow="progress[i]" aria-valuemin="0" aria-valuemax="100" :aria-label="`Mengunggah ${item.name}`">
            <div class="h-full rounded-full transition-[width]" :class="fileErrors?.[i] ? 'bg-destructive' : 'bg-primary'" :style="{ width: `${progress[i]}%` }" />
          </div>
          <span class="w-9 text-end text-xs font-medium tabular-nums">{{ progress[i] }}%</span>
        </div>
      </li>
    </ul>

    <p v-if="error" class="text-destructive text-xs" role="alert">{{ error }}</p>
  </div>
</template>
