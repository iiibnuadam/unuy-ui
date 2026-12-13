<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'

definePageMeta({ layout: 'public', public: true })

const slug = useRoute().params.slug as string
const { data: post, suspense } = usePublishedPost(slug)
await suspense().catch(() => {}) // SSR: article in the HTML
if (!post.value) throw createError({ statusCode: 404, message: 'Berita tidak ditemukan' })

useSeoMeta({
  title: () => post.value!.title,
  description: () => post.value!.excerpt,
  ogTitle: () => post.value!.title,
  ogDescription: () => post.value!.excerpt,
  ogImage: () => post.value!.cover,
  ogType: 'article',
})
</script>

<template>
  <article v-if="post" class="mx-auto max-w-3xl px-4 py-12 sm:px-6">
    <NuxtLink to="/" class="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1 text-sm"><ArrowLeft class="size-4" /> Semua berita</NuxtLink>
    <div class="text-muted-foreground mb-3 flex items-center gap-2 text-sm">
      <UiBadge variant="secondary" size="sm">{{ post.category }}</UiBadge>
      <time :datetime="post.publishedAt!">{{ formatDate(post.publishedAt!, 'long') }}</time> · {{ post.author }}
    </div>
    <h1 class="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">{{ post.title }}</h1>
    <img v-if="post.cover" :src="post.cover" :alt="post.title" class="mb-8 aspect-video w-full rounded-xl object-cover">
    <!-- The API sanitizes body on save (see mocks/data.ts cleanHtml). Your backend must do the same. -->
    <div class="article-body" v-html="post.body" />
    <div v-if="post.tags.length" class="mt-8 flex flex-wrap gap-2">
      <UiBadge v-for="t in post.tags" :key="t" variant="outline" size="sm">#{{ t }}</UiBadge>
    </div>
  </article>
</template>
