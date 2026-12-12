<script setup lang="ts">
import { toast } from '@unuy/vue/sonner'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Pengaturan' }] })

const sections = [
  { id: 'umum', label: 'Umum' },
  { id: 'notifikasi', label: 'Notifikasi' },
]
const active = ref('umum')
const form = reactive({ appName: 'Nama Aplikasi', email: 'admin@unu-jogja.ac.id', emailNotif: true, weekly: false })
</script>

<template>
  <UiPageHeader title="Pengaturan" description="Pengaturan aplikasi" />
  <UiSettingsLayout v-model="active" :sections="sections">
    <UiSettingsSection v-if="active === 'umum'" title="Umum">
      <UiSettingsRow for="appName" title="Nama aplikasi" description="Tampil di sidebar dan judul tab.">
        <UiInput id="appName" v-model="form.appName" />
      </UiSettingsRow>
      <UiSettingsRow for="email" title="Email kontak" description="Untuk balasan notifikasi.">
        <UiInput id="email" v-model="form.email" type="email" />
      </UiSettingsRow>
      <template #footer><UiButton size="sm" @click="toast.success('Pengaturan disimpan')">Simpan</UiButton></template>
    </UiSettingsSection>
    <UiSettingsSection v-else title="Notifikasi">
      <UiSettingsRow for="emailNotif" title="Email" description="Kirim email saat ada data baru.">
        <UiSwitch id="emailNotif" v-model="form.emailNotif" icons />
      </UiSettingsRow>
      <UiSettingsRow for="weekly" title="Ringkasan mingguan" description="Rekap setiap Senin pagi.">
        <UiSwitch id="weekly" v-model="form.weekly" icons />
      </UiSettingsRow>
    </UiSettingsSection>
  </UiSettingsLayout>
</template>
