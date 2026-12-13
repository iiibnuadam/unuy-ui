<script setup lang="ts">
// Template: settings page (Website Builder style) — PageHeader, HeaderDetail with info fields, SettingsLayout.
import { Clock, Copy, ExternalLink, Link2, Save, Send, Settings2, ShieldCheck } from '@lucide/vue'
import { ref } from 'vue'
import { toast } from '@unuy/vue'

const sections = [
  { id: 'basic', label: 'Basic' },
  { id: 'privacy', label: 'Privacy & HTTPS' },
  { id: 'formatting', label: 'Formatting' },
  { id: 'meta', label: 'Meta Tags' },
  { id: 'crawler', label: 'Crawler & Indexing Settings' },
  { id: 'performance', label: 'Performance & Delivery' },
  { id: 'errors', label: 'Error Handling' },
  { id: 'security', label: 'Compliance & Security' },
]
const active = ref('privacy')
const s = ref({ index: true, cookie: true, https: true, name: 'Fakultas Ekonomi', lang: 'id' })
</script>

<template>
  <div class="space-y-6">
    <UiPageHeader title="Pengaturan Website" description="Kelola konfigurasi utama website Anda." :icon="Settings2">
      <template #actions>
        <UiButton variant="outline" class="text-primary" @click="toast.success('Draft disimpan')"><Save /> Simpan Draft</UiButton>
        <UiButton @click="toast.success('Perubahan dipublikasikan')"><Send /> Publikasikan</UiButton>
      </template>
    </UiPageHeader>

    <UiHeaderDetail :fields="[{ label: 'Status', icon: ShieldCheck }, { label: 'URL Website', icon: Link2 }, { label: 'Pembaruan terakhir', icon: Clock, value: '25 Desember 2026, 14:23:56' }]">
      <template #field-0><span class="text-unu-300 inline-flex items-center gap-1.5"><span class="bg-unu-300 size-1.5 rounded-full" />Terpublikasi</span></template>
      <template #field-1>
        <span class="inline-flex items-center gap-2">fakultas-ekonomi.unu-jogja.ac.id<button type="button" aria-label="Salin URL" class="opacity-80 hover:opacity-100"><Copy class="size-4" /></button></span>
      </template>
      <template #actions>
        <UiButton class="bg-unu-50 text-unu-800 hover:bg-unu-100">Buka Website <ExternalLink /></UiButton>
      </template>
    </UiHeaderDetail>

    <UiSettingsLayout v-model="active" :sections="sections">
      <template v-if="active === 'privacy'">
        <UiSettingsSection title="Privacy">
          <UiSettingsRow for="index" title="Visible to Search Engine" description="Mengatur apakah website boleh diindeks oleh mesin pencari.">
            <UiSwitch id="index" v-model="s.index" icons />
          </UiSettingsRow>
          <UiSettingsRow for="cookie" title="Cookie Consent (Analytics & Tracking)" description="Menampilkan banner persetujuan cookie sebelum tracking dijalankan.">
            <UiSwitch id="cookie" v-model="s.cookie" icons />
          </UiSettingsRow>
        </UiSettingsSection>
        <UiSettingsSection title="HTTPS">
          <UiSettingsRow for="https" title="HTTPS Redirect" description="Mengarahkan seluruh trafik HTTP ke HTTPS untuk keamanan dan peringkat SEO.">
            <UiSwitch id="https" v-model="s.https" icons />
          </UiSettingsRow>
        </UiSettingsSection>
      </template>
      <UiSettingsSection v-else title="Basic">
        <UiSettingsRow for="site-name" title="Nama website">
          <UiInput id="site-name" v-model="s.name" class="w-72" />
        </UiSettingsRow>
        <UiSettingsRow title="Bahasa utama">
          <UiSelect v-model="s.lang"><UiSelectTrigger class="w-48"><UiSelectValue /></UiSelectTrigger><UiSelectContent><UiSelectItem value="id">Indonesia</UiSelectItem><UiSelectItem value="en">English</UiSelectItem></UiSelectContent></UiSelect>
        </UiSettingsRow>
        <template #footer><UiButton variant="outline">Batal</UiButton><UiButton>Simpan</UiButton></template>
      </UiSettingsSection>
    </UiSettingsLayout>
  </div>
</template>
