<script setup lang="ts">
// Template: student profile — ProfileHeader with tabs, ProfileDetails cards, Timeline.
import { CalendarDays, Mail, MapPin, MessageSquare, Pencil, Phone } from '@lucide/vue'
import { ref } from 'vue'
import { toast } from '@unuy/vue'

const tab = ref('profil')
const pribadi = [
  { label: 'Nama lengkap', value: 'Siti Nurhaliza' },
  { label: 'NIK', value: '3404 0145 0203 0007' },
  { label: 'Tempat, tanggal lahir', value: 'Sleman, 14 Februari 2005' },
  { label: 'Jenis kelamin', value: 'Perempuan' },
  { label: 'Alamat', value: 'Jl. Lowanu No. 47, Sorosutan, Umbulharjo, Yogyakarta', wide: true },
]
const akademik = [
  { label: 'NIM', value: '23.11.0412' },
  { label: 'Program studi', value: 'S1 Informatika' },
  { label: 'Angkatan', value: 2023 },
  { label: 'Semester', value: 5 },
  { label: 'IPK', value: '3,74' },
  { label: 'Dosen wali', value: 'Dr. Ahmad Fauzi, M.Kom.' },
  { label: 'Beasiswa', value: null },
]
const riwayat = [
  { title: 'KRS semester 5 disetujui', date: '2 Sep 2026', tone: 'success' as const },
  { title: 'Pembayaran UKT semester 5', description: 'Lunas melalui virtual account BSI.', date: '20 Agu 2026' },
  { title: 'Mengubah nomor HP', date: '3 Agu 2026' },
]
</script>

<template>
  <div class="space-y-6">
    <UiProfileHeader
      name="Siti Nurhaliza"
      subtitle="23.11.0412 · S1 Informatika · Angkatan 2023"
      :badges="[{ label: 'Aktif', variant: 'success' }, { label: 'Semester 5', variant: 'secondary' }]"
      :meta="[
        { label: 'siti.nurhaliza@student.unu-jogja.ac.id', icon: Mail, href: 'mailto:siti.nurhaliza@student.unu-jogja.ac.id' },
        { label: '0812-2771-0405', icon: Phone },
        { label: 'Yogyakarta', icon: MapPin },
        { label: 'Bergabung Agustus 2023', icon: CalendarDays },
      ]"
    >
      <template #actions>
        <UiButton variant="outline" @click="toast('Pesan terkirim')"><MessageSquare /> Kirim pesan</UiButton>
        <UiButton @click="toast.success('Mode ubah profil')"><Pencil /> Ubah profil</UiButton>
      </template>
      <UiTabs v-model="tab" class="px-5">
        <UiTabsList variant="underline">
          <UiTabsTrigger value="profil">Profil</UiTabsTrigger>
          <UiTabsTrigger value="akademik">Akademik</UiTabsTrigger>
          <UiTabsTrigger value="riwayat" :count="3">Riwayat</UiTabsTrigger>
        </UiTabsList>
      </UiTabs>
    </UiProfileHeader>

    <div class="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
      <div class="space-y-6">
        <UiProfileDetails title="Data pribadi" description="Sesuai KTP dan kartu keluarga." :fields="pribadi">
          <template #actions><UiButton variant="ghost" size="sm"><Pencil /> Ubah</UiButton></template>
        </UiProfileDetails>
        <UiProfileDetails title="Data akademik" :fields="akademik" />
      </div>
      <section class="bg-card rounded-xl border p-5 shadow-2xs">
        <h3 class="mb-4 font-semibold">Aktivitas terakhir</h3>
        <UiTimeline :items="riwayat" />
      </section>
    </div>
  </div>
</template>
