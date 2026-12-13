<script setup lang="ts">
definePageMeta({ layout: false })

const id = Number(useRoute().params.id)
const { data: post } = await useAsyncData(`post-${id}`, () => usePostApi().get(id))
if (!post.value) throw createError({ statusCode: 404, message: 'Berita tidak ditemukan' })
useHead({ title: () => post.value?.title ?? 'Ubah Berita' })
</script>

<template>
  <PostsEditor v-if="post" :key="post.id" :post="post" />
</template>
