<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { Plus, Search, Trash2 } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref } from "vue"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { Input } from "@/components/ui/input"

const props = withDefaults(defineProps<{
  placeholder?: string
  addLabel?: string
  emptyTitle?: string
  emptyDescription?: string
  /** Show a search box once the list is longer than this. `false` = never. */
  searchAfter?: number | false
  /** Maximum number of entries. */
  max?: number
  allowDuplicates?: boolean
  /** Number the entries (1, 2, 3…). */
  numbered?: boolean
  disabled?: boolean
  class?: HTMLAttributes["class"]
}>(), {
  placeholder: "Tulis lalu tekan Enter",
  addLabel: "Tambah",
  emptyTitle: "Belum ada data",
  emptyDescription: "Tambahkan data menggunakan kolom di atas.",
  searchAfter: 5,
})

const emit = defineEmits<{ add: [value: string], remove: [value: string, index: number] }>()
const model = defineModel<string[]>({ default: () => [] })
const draft = ref("")
const query = ref("")

const full = computed(() => props.max !== undefined && model.value.length >= props.max)
const duplicate = computed(() => !props.allowDuplicates && model.value.some(v => v.toLowerCase() === draft.value.trim().toLowerCase()))
const canAdd = computed(() => !!draft.value.trim() && !full.value && !duplicate.value && !props.disabled)
const showSearch = computed(() => props.searchAfter !== false && model.value.length > props.searchAfter)
const rows = computed(() => model.value
  .map((value, index) => ({ value, index }))
  .filter(r => !query.value || r.value.toLowerCase().includes(query.value.toLowerCase())))

function add() {
  if (!canAdd.value) return
  const v = draft.value.trim()
  model.value = [...model.value, v]
  emit("add", v)
  draft.value = ""
}
function remove(index: number) {
  const v = model.value[index]!
  model.value = model.value.filter((_, i) => i !== index)
  emit("remove", v, index)
}
</script>

<template>
  <div data-slot="list-editor" :class="cn('space-y-3', props.class)">
    <form class="flex gap-2" @submit.prevent="add">
      <Input v-model="draft" :placeholder="placeholder" :disabled="disabled || full" :aria-invalid="duplicate || undefined" class="flex-1" />
      <Button type="submit" :disabled="!canAdd"><Plus /> {{ addLabel }}</Button>
    </form>
    <p v-if="duplicate && draft" class="text-destructive text-xs">Sudah ada di daftar.</p>

    <div v-if="showSearch" class="relative">
      <Search class="text-muted-foreground pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2" aria-hidden="true" />
      <Input v-model="query" placeholder="Cari..." class="h-9 rounded-full ps-4 pe-10" aria-label="Cari di daftar" />
    </div>

    <EmptyState v-if="!model.length" :title="emptyTitle" :description="emptyDescription" class="border-dashed p-8" />
    <ul v-else class="divide-y rounded-lg border">
      <li v-for="r in rows" :key="r.index" class="flex items-center gap-3 px-4 py-2.5 text-sm">
        <span v-if="numbered" class="text-muted-foreground w-5 tabular-nums">{{ r.index + 1 }}.</span>
        <span class="min-w-0 flex-1 break-words"><slot name="item" :value="r.value" :index="r.index">{{ r.value }}</slot></span>
        <Button type="button" variant="ghost" size="icon-xs" class="text-destructive hover:text-destructive" :disabled="disabled" :aria-label="`Hapus ${r.value}`" @click="remove(r.index)">
          <Trash2 />
        </Button>
      </li>
      <li v-if="!rows.length" class="text-muted-foreground px-4 py-3 text-center text-sm">Tidak ditemukan.</li>
    </ul>
  </div>
</template>
