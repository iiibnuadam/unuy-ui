<script setup lang="ts">
// Template: content editor (Website Builder / CMS). Nuxt: app/pages/pengumuman/tulis.vue with definePageMeta({ layout: false }).
// `mode="preview"` shows a live preview instead of the settings column (section editors).
import { FileText, Send } from '@lucide/vue'
import { toast, useConfirm } from '@unuy/vue'
import { computed, ref } from 'vue'

defineProps<{ mode?: 'aside' | 'preview' }>()

const confirm = useConfirm()
const title = ref('Pendaftaran Beasiswa Unggulan 2027 Dibuka')
const body = ref('')
const category = ref<string>()
const tags = ref<string[]>(['beasiswa'])
const cover = ref<(File | string)[]>([])
const date = ref<string | null>(null)
const featured = ref(false)
const published = ref(true)
const lang = ref('id')
const slug = computed(() => title.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))

async function saveDraft() {
  if (await confirm({ title: 'Simpan sebagai draf?', description: 'Draf bisa dilanjutkan kapan saja dari daftar pengumuman.', confirmText: 'Simpan Draf', icon: FileText }))
    toast.success('Draf disimpan')
}
async function publish() {
  if (await confirm({ title: 'Publikasikan pengumuman?', description: 'Pengumuman akan langsung tampil di website.', confirmText: 'Publikasi', icon: Send }))
    toast.success('Pengumuman dipublikasikan')
}
</script>

<template>
  <UiEditorLayout title="Tulis Pengumuman" back-href="#" status="Draf tersimpan 10.21" :full-height="false">
    <template #title-extra>
      <UiTabs v-model="lang" class="hidden md:flex">
        <UiTabsList class="h-8"><UiTabsTrigger value="id" class="text-xs">ID</UiTabsTrigger><UiTabsTrigger value="en" class="text-xs">EN</UiTabsTrigger></UiTabsList>
      </UiTabs>
    </template>
    <template #actions>
      <UiButton variant="ghost" size="sm" class="text-destructive hover:text-destructive">Batalkan</UiButton>
      <UiButton variant="outline" size="sm" @click="saveDraft">Simpan Draf</UiButton>
      <UiButton size="sm" @click="publish"><Send /> Publikasi</UiButton>
    </template>

    <div class="mx-auto max-w-3xl space-y-4">
      <UiInput v-model="title" placeholder="Masukkan judul pengumuman" class="h-15.5 text-lg font-semibold" />
      <p class="text-muted-foreground text-xs">Slug: /pengumuman/{{ slug }}</p>
      <UiRichTextEditor v-model="body" placeholder="Tulis isi pengumuman..." />
    </div>

    <template v-if="mode === 'preview'" #preview>
      <article class="space-y-3 p-6">
        <UiBadge variant="soft" size="sm" shape="pill">{{ category ?? 'Pengumuman' }}</UiBadge>
        <h2 class="text-2xl font-semibold">{{ title || 'Judul pengumuman' }}</h2>
        <div class="text-muted-foreground prose-sm text-sm" v-html="body || '<p>Isi pengumuman tampil di sini.</p>'" />
      </article>
    </template>

    <template v-else #aside>
      <div class="space-y-2">
        <UiLabel>Kategori</UiLabel>
        <UiSelect v-model="category">
          <UiSelectTrigger class="w-full"><UiSelectValue placeholder="Pilih kategori" /></UiSelectTrigger>
          <UiSelectContent>
            <UiSelectItem v-for="c in ['Akademik', 'Beasiswa', 'Kemahasiswaan']" :key="c" :value="c">{{ c }}</UiSelectItem>
          </UiSelectContent>
        </UiSelect>
      </div>
      <div class="space-y-2">
        <UiLabel>Tag</UiLabel>
        <UiTagsInput v-model="tags">
          <UiTagsInputItem v-for="t in tags" :key="t" :value="t"><UiTagsInputItemText /><UiTagsInputItemDelete /></UiTagsInputItem>
          <UiTagsInputInput placeholder="Tambah tag" />
        </UiTagsInput>
      </div>
      <div class="space-y-2">
        <UiLabel>Gambar sampul</UiLabel>
        <UiFileUpload v-model="cover" accept="image/*" hint="PNG atau JPG, maks 2MB" :max-size-mb="2" />
      </div>
      <div class="space-y-2">
        <UiLabel>Tanggal terbit</UiLabel>
        <UiDatePicker v-model="date" />
      </div>
      <div class="flex items-center justify-between">
        <UiLabel for="featured">Featured</UiLabel>
        <UiSwitch id="featured" v-model="featured" size="sm" />
      </div>
      <div class="flex items-center justify-between">
        <UiLabel for="status">Aktif</UiLabel>
        <UiSwitch id="status" v-model="published" size="sm" />
      </div>
    </template>
  </UiEditorLayout>
</template>
