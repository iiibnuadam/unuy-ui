<script setup lang="ts">
definePageMeta({ layout: false })

const id = Number(useRoute().params.id)
const { data: post, isPending, error } = usePost(id)
useSeoMeta({ title: () => post.value?.title ?? 'Ubah Berita' })
</script>

<template>
  <div v-if="isPending" class="mx-auto max-w-3xl space-y-4 p-8">
    <UiSkeleton class="h-15 w-full" />
    <UiSkeleton class="h-96 w-full" />
  </div>
  <UiEmptyState v-else-if="error || !post" class="mx-auto mt-24 max-w-md" title="Berita tidak ditemukan" description="Mungkin sudah dihapus.">
    <UiButton variant="outline" as-child><NuxtLink to="/admin/posts">Kembali ke daftar</NuxtLink></UiButton>
  </UiEmptyState>
  <PostEditor v-else :key="post.id" :post="post" />
</template>
