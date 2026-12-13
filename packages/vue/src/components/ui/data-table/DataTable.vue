<script setup lang="ts" generic="TData">
import type { Column, ColumnDef, ColumnPinningState, RowSelectionState, SortingState, VisibilityState } from "@tanstack/vue-table"
import type { CSSProperties, HTMLAttributes } from "vue"
import { FlexRender, getCoreRowModel, getPaginationRowModel, getSortedRowModel, useVueTable } from "@tanstack/vue-table"
import { ArrowDown, ArrowUp, ChevronsUpDown } from "@lucide/vue"
import { cn } from "cn"
import { computed, h, ref } from "vue"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { EmptyState } from "@/components/ui/empty-state"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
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
  /** Show a rows-per-page select in the footer, e.g. `[10, 25, 50]`. Use with `v-model:page-size`. */
  pageSizeOptions?: number[]
  /** A search or filter is active — empty result shows "not found" instead of "no data". */
  searchActive?: boolean
  emptyTitle?: string
  emptyDescription?: string
  /** Hide the "Total N data" line and pagination. */
  hideFooter?: boolean
  /**
   * Freeze columns to the left or right edge while the table scrolls horizontally.
   * Column ids (accessorKey or id). Give pinned columns a `size` so offsets line up.
   */
  pin?: ColumnPinningState
  /** Adds a checkbox column (pinned left). Use with `v-model:selection`. */
  selectable?: boolean
  /** Row id for selection keys; defaults to the row index. */
  rowKey?: keyof TData & string
  /** Max height of the scroll area (e.g. `"420px"`); the header stays sticky. */
  maxHeight?: string
  /** Tighter rows. */
  dense?: boolean
  /** Zebra rows. */
  striped?: boolean
  /** Extra classes per row, e.g. `r => r.errors?.length && 'bg-warning/10'` for an import review. */
  rowClass?: (row: TData) => HTMLAttributes["class"]
  class?: HTMLAttributes["class"]
}>(), {})

defineEmits<{
  retry: []
  /** A body row was clicked (not fired for clicks on buttons, links or inputs inside it). */
  rowClick: [row: TData]
}>()

/** Rows per page. */
const pageSize = defineModel<number>("pageSize", { default: 10 })

const page = defineModel<number>("page", { default: 1 })
const sorting = defineModel<SortingState>("sorting", { default: () => [] })
const localSorting = ref<SortingState>(sorting.value)
/** Selected row ids → `true`. Rows: `data.filter(r => selection[r.id])`. */
const selection = defineModel<RowSelectionState>("selection", { default: () => ({}) })
/** Hidden columns: `{ email: false }`. */
const columnVisibility = defineModel<VisibilityState>("columnVisibility", { default: () => ({}) })

const selectColumn: ColumnDef<TData, any> = {
  id: "__select",
  size: 40,
  enableSorting: false,
  enableHiding: false,
  header: ({ table }) => h(Checkbox, {
    "modelValue": table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate"),
    "aria-label": "Pilih semua",
    "onUpdate:modelValue": (v: boolean | "indeterminate") => table.toggleAllPageRowsSelected(!!v),
  }),
  cell: ({ row }) => h(Checkbox, {
    "modelValue": row.getIsSelected(),
    "aria-label": "Pilih baris",
    "onUpdate:modelValue": (v: boolean | "indeterminate") => row.toggleSelected(!!v),
  }),
}

const allColumns = computed(() => props.selectable ? [selectColumn, ...props.columns] : props.columns)
const pinning = computed<ColumnPinningState>(() => ({
  left: [...(props.selectable ? ["__select"] : []), ...(props.pin?.left ?? [])],
  right: props.pin?.right ?? [],
}))

function update<T>(u: T | ((old: T) => T), old: T): T {
  return typeof u === "function" ? (u as (old: T) => T)(old) : u
}

const table = useVueTable({
  get data() { return props.data },
  get columns() { return allColumns.value },
  get enableRowSelection() { return props.selectable },
  getRowId: (row, i) => (props.rowKey ? String(row[props.rowKey]) : String(i)),
  get manualPagination() { return props.manual },
  get manualSorting() { return props.manual },
  get pageCount() { return props.manual ? Math.ceil((props.total ?? 0) / pageSize.value) : undefined },
  state: {
    get sorting() { return localSorting.value },
    get pagination() { return { pageIndex: page.value - 1, pageSize: pageSize.value } },
    get columnPinning() { return pinning.value },
    get rowSelection() { return selection.value },
    get columnVisibility() { return columnVisibility.value },
  },
  onRowSelectionChange: u => (selection.value = update(u, selection.value)),
  onColumnVisibilityChange: u => (columnVisibility.value = update(u, columnVisibility.value)),
  onSortingChange: (u) => {
    localSorting.value = update(u, localSorting.value)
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
const selectedCount = computed(() => Object.values(selection.value).filter(Boolean).length)
const colCount = computed(() => table.getVisibleLeafColumns().length)

function pinStyle(column: Column<TData, unknown>): CSSProperties | undefined {
  const side = column.getIsPinned()
  const size = column.getSize()
  const width = side || size !== 150 ? `${size}px` : undefined
  if (!side) return width ? { width } : undefined
  return {
    width,
    minWidth: width,
    maxWidth: width,
    left: side === "left" ? `${column.getStart("left")}px` : undefined,
    right: side === "right" ? `${column.getAfter("right")}px` : undefined,
  }
}

function pinClass(column: Column<TData, unknown>, head = false) {
  const side = column.getIsPinned()
  if (!side) return undefined
  return cn(
    "sticky",
    head ? "bg-[color-mix(in_oklch,var(--color-muted)_50%,var(--color-card))] z-20" : "bg-card z-[1] group-hover/row:bg-muted group-data-[state=selected]/row:bg-muted",
    !head && props.striped && "group-even/row:bg-[color-mix(in_oklch,var(--color-muted)_40%,var(--color-card))]",
    side === "left" && column.getIsLastColumn("left") && "shadow-[6px_0_6px_-6px_rgb(0_0_0/0.15)]",
    side === "right" && column.getIsFirstColumn("right") && "shadow-[-6px_0_6px_-6px_rgb(0_0_0/0.15)]",
  )
}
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

    <div
      v-else
      class="bg-card overflow-hidden rounded-lg border shadow-xs"
      :style="maxHeight ? { '--dt-max-h': maxHeight } : undefined"
    >
      <Table :container-class="maxHeight && 'max-h-(--dt-max-h)'">
        <TableHeader class="sticky top-0 z-10">
          <TableRow v-for="group in table.getHeaderGroups()" :key="group.id" class="hover:bg-transparent">
            <TableHead
              v-for="header in group.headers"
              :key="header.id"
              :style="pinStyle(header.column)"
              :class="cn(dense && 'h-8', pinClass(header.column, true))"
            >
              <button
                v-if="!header.isPlaceholder && header.column.getCanSort()"
                type="button"
                class="hover:text-foreground -ml-1 inline-flex items-center gap-1 rounded px-1 tracking-wide uppercase"
                @click="header.column.toggleSorting()"
              >
                <FlexRender :render="header.column.columnDef.header" :props="header.getContext()" />
                <ArrowUp v-if="header.column.getIsSorted() === 'asc'" class="size-3.5" />
                <ArrowDown v-else-if="header.column.getIsSorted() === 'desc'" class="size-3.5" />
                <ChevronsUpDown v-else class="size-3.5 opacity-40" />
              </button>
              <FlexRender v-else-if="!header.isPlaceholder && header.column.columnDef.header !== ''" :render="header.column.columnDef.header" :props="header.getContext()" />
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="loading">
            <TableRow v-for="i in Math.min(pageSize, 5)" :key="`s${i}`">
              <TableCell v-for="c in colCount" :key="c"><Skeleton class="h-5 w-full" /></TableCell>
            </TableRow>
          </template>
          <TableRow v-else-if="error">
            <TableCell :colspan="colCount" class="py-10 text-center">
              <p class="text-destructive mb-3 text-sm">{{ error }}</p>
              <Button variant="outline" size="sm" @click="$emit('retry')">Coba lagi</Button>
            </TableCell>
          </TableRow>
          <template v-else>
            <TableRow
              v-for="row in rows"
              :key="row.id"
              :data-state="row.getIsSelected() ? 'selected' : undefined"
              :class="cn('group/row', striped && 'even:bg-muted/40', rowClass?.(row.original))"
              @click="(e: MouseEvent) => !(e.target as HTMLElement).closest('button,a,input,label,[role=menuitem]') && $emit('rowClick', row.original)"
            >
              <TableCell
                v-for="cell in row.getVisibleCells()"
                :key="cell.id"
                :style="pinStyle(cell.column)"
                :class="cn(dense && 'py-1', pinClass(cell.column))"
              >
                <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
      <div v-if="!hideFooter" class="flex flex-col items-center justify-between gap-2 border-t px-4 py-3 sm:flex-row">
        <div class="flex items-center gap-3">
        <Select
          v-if="pageSizeOptions?.length"
          :model-value="pageSize"
          @update:model-value="(v) => { pageSize = Number(v); page = 1 }"
        >
          <SelectTrigger size="sm" class="h-8 gap-1 px-2 text-xs" aria-label="Baris per halaman">
            {{ pageSize }}
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="n in pageSizeOptions" :key="n" :value="n">{{ n }}</SelectItem>
          </SelectContent>
        </Select>
        <p class="text-muted-foreground text-xs">
          <template v-if="selectedCount">{{ selectedCount }} dipilih · </template>
          <template v-if="total > pageSize">Menampilkan {{ (page - 1) * pageSize + 1 }}–{{ Math.min(page * pageSize, total) }} dari {{ total }} data</template>
          <template v-else>Total {{ total }} data</template>
        </p>
        </div>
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
  </div>
</template>
