<script setup lang="ts">
// Full-page post editor, used by pages/admin/posts/new.vue and [id].vue as <PostEditor :post="…" />.
import type { PostPayload } from '../schemas/post.schema'
import type { Post, PostStatus } from '../types/post.type'
import { Send } from '@lucide/vue'
import { toast } from '@unuy/vue/sonner'
import { postPayloadSchema } from '../schemas/post.schema'

const props = defineProps<{ post?: Post | null }>()

const confirm = useConfirm()
const { create, update } = usePostMutation()

// Form state is looser than the payload (category starts empty); the schema checks it on save.
const form = reactive({
  title: props.post?.title ?? '',
  excerpt: props.post?.excerpt ?? '',
  body: props.post?.body ?? '',
  category: (props.post?.category ?? '') as string,
  tags: [...(props.post?.tags ?? [])],
  cover: props.post?.cover ?? '',
  status: (props.post?.status ?? 'draft') as PostStatus,
})
const errors = ref<Partial<Record<keyof PostPayload, string>>>({})
const saving = computed(() => create.isPending.value || update.isPending.value)
const savedAt = ref(props.post ? formatDate(props.post.updatedAt) : '')
const slug = computed(() => slugify(form.title) || 'judul-berita')

async function save(status: PostStatus) {
  const parsed = postPayloadSchema.safeParse({ ...form, status })
  if (!parsed.success) {
    errors.value = Object.fromEntries(parsed.error.issues.map(i => [i.path[0], i.message]))
    toast.error('Periksa lagi isian yang ditandai.')
    return
  }
  errors.value = {}
  if (status === 'published' && props.post?.status !== 'published'
    && !await confirm({ title: 'Terbitkan berita?', description: 'Berita langsung tampil di situs publik.', confirmText: 'Terbitkan', icon: Send })) return

  const saved = props.post
    ? await update.mutateAsync({ id: props.post.id, body: parsed.data })
    : await create.mutateAsync(parsed.data)
  form.status = saved.status
  savedAt.value = new Intl.DateTimeFormat('id-ID', { timeStyle: 'short' }).format(new Date(saved.updatedAt))
  toast.success(status === 'published' ? 'Berita diterbitkan' : 'Draf disimpan')
  if (!props.post) await navigateTo(`/admin/posts/${saved.id}`, { replace: true })
}
</script>

<template>
  <UiEditorLayout
    :title="post ? 'Ubah Berita' : 'Tulis Berita'"
    back-href="/admin/posts"
    :status="savedAt ? `${POST_STATUS[form.status].label} · disimpan ${savedAt}` : 'Belum disimpan'"
  >
    <template #actions>
      <UiButton v-if="post?.status === 'published'" variant="ghost" size="sm" as-child>
        <NuxtLink :to="`/berita/${post.slug}`" target="_blank">Lihat</NuxtLink>
      </UiButton>
      <UiButton variant="outline" size="sm" :disabled="saving" @click="save('draft')">
        {{ form.status === 'published' ? 'Jadikan Draf' : 'Simpan Draf' }}
      </UiButton>
      <UiButton size="sm" :loading="saving" @click="save('published')">
        <Send /> {{ post?.status === 'published' ? 'Perbarui' : 'Terbitkan' }}
      </UiButton>
    </template>

    <div class="mx-auto max-w-3xl space-y-4">
      <div class="space-y-1">
        <UiInput v-model="form.title" placeholder="Judul berita" class="h-15.5 text-lg font-semibold" :aria-invalid="!!errors.title" aria-label="Judul" />
        <p v-if="errors.title" class="text-destructive text-xs">{{ errors.title }}</p>
        <p class="text-muted-foreground text-xs">URL: /berita/{{ slug }}</p>
      </div>
      <UiRichTextEditor v-model="form.body" placeholder="Tulis isi berita..." />
    </div>

    <template #aside>
      <div class="space-y-2">
        <UiLabel for="category">Kategori</UiLabel>
        <UiSelect v-model="form.category">
          <UiSelectTrigger id="category" class="w-full" :aria-invalid="!!errors.category"><UiSelectValue placeholder="Pilih kategori" /></UiSelectTrigger>
          <UiSelectContent>
            <UiSelectItem v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</UiSelectItem>
          </UiSelectContent>
        </UiSelect>
        <p v-if="errors.category" class="text-destructive text-xs">{{ errors.category }}</p>
      </div>
      <div class="space-y-2">
        <UiLabel for="excerpt">Ringkasan</UiLabel>
        <UiTextarea id="excerpt" v-model="form.excerpt" rows="3" placeholder="Tampil di kartu berita dan mesin pencari" />
        <p :class="['text-xs', errors.excerpt ? 'text-destructive' : 'text-muted-foreground']">{{ errors.excerpt ?? `${form.excerpt.length}/200` }}</p>
      </div>
      <div class="space-y-2">
        <UiLabel>Tag</UiLabel>
        <UiTagsInput v-model="form.tags">
          <UiTagsInputItem v-for="t in form.tags" :key="t" :value="t"><UiTagsInputItemText /><UiTagsInputItemDelete /></UiTagsInputItem>
          <UiTagsInputInput placeholder="Tambah tag" />
        </UiTagsInput>
      </div>
      <div class="space-y-2">
        <!-- ponytail: URL only. Add an upload endpoint + <UiFileUpload> when you have storage. -->
        <UiLabel for="cover">URL gambar sampul</UiLabel>
        <UiInput id="cover" v-model="form.cover" placeholder="https://…" :aria-invalid="!!errors.cover" />
        <p v-if="errors.cover" class="text-destructive text-xs">{{ errors.cover }}</p>
        <img v-if="form.cover" :src="form.cover" alt="" class="aspect-video w-full rounded-lg border object-cover">
      </div>
    </template>
  </UiEditorLayout>
</template>
