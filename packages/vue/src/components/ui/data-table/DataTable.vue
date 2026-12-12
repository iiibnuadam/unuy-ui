<script setup lang="ts" generic="TData">
import type { ColumnDef, SortingState } from "@tanstack/vue-table"
import type { HTMLAttributes } from "vue"
import { FlexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useVueTable } from "@tanstack/vue-table"
import { ArrowDown, ArrowUp, ChevronsUpDown } from "@lucide/vue"
import { cn } from "cn"
import { computed, ref } from "vue"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const props = withDefaults(defineProps<{
  columns: ColumnDef<TData, any>[]
  data: TData[]
  loading?: boolean
  /** Error message; shows an error state with a retry button (emits `retry`). */
  error?: string | null
  /**
   * Server-side mode: `data` is the current page only and `total` is the full row count.
   * Watch `page` / `pageSize` / `sorting` and refetch.
   */
  manual?: boolean
  total?: number
  pageSize?: number
  /** A search or filter is active — empty result shows "not found" instead of "no data". */
  searchActive?: boolean
  emptyTitle?: string
  emptyDescription?: string
  /** Hide the "Total N data" line and pagination. */
  hideFooter?: boolean
  class?: HTMLAttributes["class"]
}>(), { pageSize: 10 })

defineEmits<{ retry: [] }>()

const page = defineModel<number>("page", { default: 1 })
const sorting = defineModel<SortingState>("sorting", { default: () => [] })
const localSorting = ref<SortingState>(sorting.value)

const table = useVueTable({
  get data() { return props.data },
  get columns() { return props.columns },
  get manualPagination() { return props.manual },
  get manualSorting() { return props.manual },
  get pageCount() { return props.manual ? Math.ceil((props.total ?? 0) / props.pageSize) : undefined },
  state: {
    get sorting() { return localSorting.value },
    get pagination() { return { pageIndex: page.value - 1, pageSize: props.pageSize } },
  },
  onSortingChange: (u) => {
    localSorting.value = typeof u === "function" ? u(localSorting.value) : u
    sorting.value = localSorting.value
    page.value = 1
  },
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
})

const total = computed(() => props.manual ? (props.total ?? 0) : props.data.length)
const rows = computed(() => table.getRowModel().rows)
const isEmpty = computed(() => !props.loading && !props.error && rows.value.length === 0)
</script>

<template>
  <div data-slot="data-table" :class="cn('space-y-3', props.class)">
    <EmptyState
      v-if="isEmpty"
      :variant="searchActive ? 'search' : 'empty'"
      :title="searchActive ? undefined : emptyTitle"
      :description="searchActive ? undefined : emptyDescription"
    >
      <slot name="empty" />
    </EmptyState>

    <div v-else class="bg-card overflow-hidden rounded-lg border shadow-xs">
      <Table>
        <TableHeader class="bg-card sticky top-0 z-10 shadow-sm">
          <TableRow v-for="group in table.getHeaderGroups()" :key="group.id">
            <TableHead v-for="header in group.headers" :key="header.id" :style="{ width: header.getSize() !== 150 ? `${header.getSize()}px` : undefined }">
              <button
                v-if="!header.isPlaceholder && header.column.getCanSort()"
                type="button"
                class="hover:text-foreground -ml-1 inline-flex items-center gap-1 rounded px-1"
                @click="header.column.toggleSorting()"
              >
                <FlexRender :render="header.column.columnDef.header" :props="header.getContext()" />
                <ArrowUp v-if="header.column.getIsSorted() === 'asc'" class="size-3.5" />
                <ArrowDown v-else-if="header.column.getIsSorted() === 'desc'" class="size-3.5" />
                <ChevronsUpDown v-else class="size-3.5 opacity-40" />
              </button>
              <FlexRender v-else-if="!header.isPlaceholder" :render="header.column.columnDef.header" :props="header.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="loading">
            <TableRow v-for="i in Math.min(pageSize, 5)" :key="`s${i}`">
              <TableCell v-for="c in columns.length" :key="c"><Skeleton class="h-5 w-full" /></TableCell>
            </TableRow>
          </template>
          <TableRow v-else-if="error">
            <TableCell :colspan="columns.length" class="py-10 text-center">
              <p class="text-destructive mb-3 text-sm">{{ error }}</p>
              <Button variant="outline" size="sm" @click="$emit('retry')">Coba lagi</Button>
            </TableCell>
          </TableRow>
          <template v-else>
            <TableRow v-for="row in rows" :key="row.id" :data-state="row.getIsSelected() ? 'selected' : undefined">
              <TableCell v-for="cell in row.getVisibleCells()" :key="cell.id">
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>

    <div v-if="!hideFooter && !isEmpty" class="flex flex-col items-center justify-between gap-2 sm:flex-row">
      <p class="text-muted-foreground text-xs">Total {{ total }} data</p>
      <Pagination
        v-if="total > pageSize"
        v-slot="{ page: current }"
        :page="page"
        :total="total"
        :items-per-page="pageSize"
        :sibling-count="1"
        show-edges
        class="mx-0 w-auto"
        @update:page="(p) => (page = p)"
      >
        <PaginationContent v-slot="{ items }">
          <PaginationPrevious />
          <template v-for="(item, i) in items" :key="i">
            <PaginationItem v-if="item.type === 'page'" :value="item.value" :is-active="item.value === current" size="icon-sm">
              {{ item.value }}
            </PaginationItem>
            <PaginationEllipsis v-else :index="i" />
          </template>
          <PaginationNext />
        </PaginationContent>
      </Pagination>
    </div>
  </div>
</template>
