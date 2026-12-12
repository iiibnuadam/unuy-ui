<script setup lang="ts">
import { SettingsLayout, SettingsRow, SettingsSection } from '@unuy/vue/blocks/settings'
import { Button } from '@unuy/vue/button'
import { Input } from '@unuy/vue/input'
import { PageHeader } from '@unuy/vue/page-header'
import { toast } from '@unuy/vue/sonner'
import { Switch } from '@unuy/vue/switch'
import { reactive, ref } from 'vue'

const sections = [
  { id: 'umum', label: 'Umum' },
  { id: 'notifikasi', label: 'Notifikasi' },
]
const active = ref('umum')
const form = reactive({ appName: 'Nama Aplikasi', email: 'admin@unu-jogja.ac.id', emailNotif: true, weekly: false })
</script>

<template>
  <PageHeader title="Pengaturan" description="Pengaturan aplikasi" />
  <SettingsLayout v-model="active" :sections="sections">
    <SettingsSection v-if="active === 'umum'" title="Umum">
      <SettingsRow for="appName" title="Nama aplikasi" description="Tampil di sidebar dan judul tab.">
        <Input id="appName" v-model="form.appName" />
      </SettingsRow>
      <SettingsRow for="email" title="Email kontak" description="Untuk balasan notifikasi.">
        <Input id="email" v-model="form.email" type="email" />
      </SettingsRow>
      <template #footer><Button size="sm" @click="toast.success('Pengaturan disimpan')">Simpan</Button></template>
    </SettingsSection>
    <SettingsSection v-else title="Notifikasi">
      <SettingsRow for="emailNotif" title="Email" description="Kirim email saat ada data baru.">
        <Switch id="emailNotif" v-model="form.emailNotif" icons />
      </SettingsRow>
      <SettingsRow for="weekly" title="Ringkasan mingguan" description="Rekap setiap Senin pagi.">
        <Switch id="weekly" v-model="form.weekly" icons />
      </SettingsRow>
    </SettingsSection>
  </SettingsLayout>
</template>
