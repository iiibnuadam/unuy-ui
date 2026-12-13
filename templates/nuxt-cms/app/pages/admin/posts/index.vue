<script setup lang="ts">
// Post list: status tabs + category filter + search + server-side table + delete confirm.
import type { ColumnDef } from '@unuy/vue/data-table'
import type { RowAction } from '@unuy/vue/row-actions'
import type { Post, PostStatus } from '#layers/posts/types/post.type'
import { ExternalLink, Newspaper, Pencil, Plus, Trash2 } from '@lucide/vue'
import { Badge } from '@unuy/vue/badge'
import { RowActions } from '@unuy/vue/row-actions'
import { toast } from '@unuy/vue/sonner'
import { h } from 'vue'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Konten' }, { title: 'Berita' }] })
useSeoMeta({ title: 'Berita' })

const confirm = useConfirm()
const { remove: removePost } = usePostMutation()

const page = ref(1)
const q = ref('')
const status = ref<'all' | PostStatus>('all')
const category = ref('all')
watch([q, status, category], () => (page.value = 1))

const { data, isFetching, error, refetch } = usePostList(() => ({
  page: page.value,
  q: q.value,
  status: status.value === 'all' ? '' : status.value,
  category: category.value === 'all' ? '' : category.value,
}))

const actions = (p: Post): RowAction[] => [
  { label: 'Ubah', icon: Pencil, onSelect: () => navigateTo(`/admin/posts/${p.id}`) },
  ...(p.status === 'published' ? [{ label: 'Lihat di situs', icon: ExternalLink, onSelect: () => navigateTo(`/berita/${p.slug}`, { open: { target: '_blank' } }) }] : []),
  { label: 'Hapus', icon: Trash2, variant: 'destructive', onSelect: () => remove(p) },
]
const columns: ColumnDef<Post>[] = [
  { accessorKey: 'title', header: 'Judul', enableSorting: false, cell: ({ row }) => h('div', { class: 'max-w-md' }, [h('p', { class: 'truncate font-medium' }, row.original.title), h('p', { class: 'text-muted-foreground truncate text-xs' }, `/berita/${row.original.slug}`)]) },
  { accessorKey: 'category', header: 'Kategori', size: 140, enableSorting: false },
  { accessorKey: 'status', header: 'Status', size: 100, enableSorting: false, cell: ({ row }) => h(Badge, { variant: POST_STATUS[row.original.status].variant, size: 'sm' }, () => POST_STATUS[row.original.status].label) },
  { accessorKey: 'updatedAt', header: 'Diperbarui', size: 140, enableSorting: false, cell: ({ row }) => formatDate(row.original.updatedAt) },
  { id: 'actions', header: () => h('span', { class: 'sr-only' }, 'Aksi'), size: 56, enableSorting: false, cell: ({ row }) => h(RowActions, { actions: actions(row.original) }) },
]

async function remove(p: Post) {
  if (!await confirm({ title: `Hapus "${p.title}"?`, description: 'Berita yang dihapus tidak bisa dikembalikan.', confirmText: 'Hapus', variant: 'destructive' })) return
  await removePost.mutateAsync(p.id) // invalidates ['posts'], the list refetches
  toast.success('Berita dihapus')
}
</script>

<template>
  <UiPageHeader title="Berita" description="Tulis dan terbitkan berita kampus" :icon="Newspaper">
    <template #actions>
      <UiButton as-child><NuxtLink to="/admin/posts/new"><Plus /> Tulis Berita</NuxtLink></UiButton>
    </template>
  </UiPageHeader>

  <div class="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
    <UiTabs v-model="status">
      <UiTabsList variant="segment">
        <UiTabsTrigger value="all">Semua</UiTabsTrigger>
        <UiTabsTrigger value="published">Terbit</UiTabsTrigger>
        <UiTabsTrigger value="draft">Draf</UiTabsTrigger>
      </UiTabsList>
    </UiTabs>
    <div class="flex flex-col gap-2 sm:flex-row">
      <UiSelect v-model="category">
        <UiSelectTrigger class="w-full sm:w-48"><UiSelectValue /></UiSelectTrigger>
        <UiSelectContent>
          <UiSelectItem value="all">Semua kategori</UiSelectItem>
          <UiSelectItem v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</UiSelectItem>
        </UiSelectContent>
      </UiSelect>
      <UiSearchInput v-model="q" :debounce="300" placeholder="Cari judul..." />
    </div>
  </div>

  <UiDataTable
    v-model:page="page"
    :columns="columns"
    :data="data?.data ?? []"
    :total="data?.total ?? 0"
    manual
    :loading="isFetching"
    :error="error?.message"
    :search-active="!!q || status !== 'all' || category !== 'all'"
    empty-title="Belum Ada Berita"
    empty-description='Klik "Tulis Berita" untuk membuat yang pertama.'
    @retry="refetch()"
    @row-click="(p: Post) => navigateTo(`/admin/posts/${p.id}`)"
  />
</template>
