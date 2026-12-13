<script setup lang="ts">
// Public news list: published posts only, filter with ?kategori=, paginate with ?page=.
definePageMeta({ layout: 'public', public: true })
useSeoMeta({ title: 'Berita', description: 'Berita dan pengumuman terbaru Universitas Nahdlatul Ulama Yogyakarta.' })

const route = useRoute()
const category = computed(() => (route.query.kategori as string) || '')
const page = computed(() => Number(route.query.page) || 1)
const pageSize = 9

const { data, isPending, suspense } = usePublishedPostList(() => ({ page: page.value, pageSize, category: category.value }))
// SSR: wait for the data so the posts are in the HTML (search engines, link previews).
await suspense().catch(() => {})
const pages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / pageSize)))
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-12 sm:px-6">
    <div class="mb-8 space-y-4">
      <h1 class="text-3xl font-semibold tracking-tight">{{ category || 'Berita terbaru' }}</h1>
      <div class="flex flex-wrap gap-2">
        <UiButton :variant="!category ? 'default' : 'outline'" size="sm" as-child><NuxtLink to="/">Semua</NuxtLink></UiButton>
        <UiButton v-for="c in CATEGORIES" :key="c" :variant="category === c ? 'default' : 'outline'" size="sm" as-child>
          <NuxtLink :to="{ query: { kategori: c } }">{{ c }}</NuxtLink>
        </UiButton>
      </div>
    </div>

    <div v-if="isPending" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <UiSkeleton v-for="i in 6" :key="i" class="h-80 rounded-xl" />
    </div>
    <UiEmptyState v-else-if="!data?.data.length" title="Belum ada berita" description="Berita yang diterbitkan akan tampil di sini." />
    <div v-else class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink v-for="p in data.data" :key="p.id" :to="`/berita/${p.slug}`" class="group">
        <UiCard class="h-full gap-0 overflow-hidden py-0 transition-shadow group-hover:shadow-sm">
          <img v-if="p.cover" :src="p.cover" :alt="p.title" class="aspect-video w-full object-cover" loading="lazy">
          <UiCardContent class="space-y-2 p-5">
            <div class="text-muted-foreground flex items-center gap-2 text-xs">
              <UiBadge variant="secondary" size="sm">{{ p.category }}</UiBadge>
              <time :datetime="p.publishedAt!">{{ formatDate(p.publishedAt!) }}</time>
            </div>
            <h2 class="group-hover:text-primary line-clamp-2 font-semibold">{{ p.title }}</h2>
            <p class="text-muted-foreground line-clamp-2 text-sm">{{ p.excerpt }}</p>
          </UiCardContent>
        </UiCard>
      </NuxtLink>
    </div>

    <nav v-if="pages > 1" class="mt-10 flex items-center justify-center gap-3 text-sm" aria-label="Halaman">
      <UiButton v-if="page > 1" variant="outline" size="sm" as-child><NuxtLink :to="{ query: { ...route.query, page: page - 1 } }">Sebelumnya</NuxtLink></UiButton>
      <span class="text-muted-foreground">Halaman {{ page }} dari {{ pages }}</span>
      <UiButton v-if="page < pages" variant="outline" size="sm" as-child><NuxtLink :to="{ query: { ...route.query, page: page + 1 } }">Berikutnya</NuxtLink></UiButton>
    </nav>
  </section>
</template>
