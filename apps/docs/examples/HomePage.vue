<script setup lang="ts">
// Template: student home — OnboardingChecklist + NotificationList (the bell lives in the navbar).
import type { NotificationItem } from '@unuy/vue/blocks/notifications'
import type { OnboardingStep } from '@unuy/vue/blocks/onboarding'
import { BookOpen, CalendarClock, Wallet } from '@lucide/vue'
import { toast } from '@unuy/vue'

defineProps<{ notifications: NotificationItem[] }>()
const emit = defineEmits<{ read: [id?: NotificationItem['id']] }>()

const steps: OnboardingStep[] = [
  { id: 'akun', title: 'Aktivasi akun SSO', done: true },
  { id: 'biodata', title: 'Lengkapi biodata', description: 'NIK, alamat, dan data orang tua.', done: true },
  { id: 'foto', title: 'Unggah pas foto', description: 'Latar merah, format JPG, maks. 1 MB.', action: 'Unggah' },
  { id: 'ukt', title: 'Bayar UKT semester 1', description: 'Batas 30 Agustus 2026.', action: 'Bayar' },
  { id: 'krs', title: 'Isi KRS', description: 'Setelah UKT terverifikasi.', action: 'Isi KRS' },
]
</script>

<template>
  <div class="space-y-6">
    <UiPageHeader title="Assalamu'alaikum, Siti" description="Selamat datang di SIAKAD UNU Yogyakarta." />
    <div class="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
      <div class="space-y-6">
        <UiOnboardingChecklist
          title="Langkah mahasiswa baru"
          description="Selesaikan sebelum perkuliahan dimulai 8 September."
          :steps="steps"
          dismissible
          @action="toast(`Membuka: ${$event.title}`)"
        />
        <div class="grid gap-4 sm:grid-cols-3">
          <UiStatCard label="SKS diambil" value="20" :icon="BookOpen" />
          <UiStatCard label="Kelas hari ini" value="2" :icon="CalendarClock" />
          <UiStatCard label="Tagihan" value="Rp3,2 jt" :icon="Wallet" hint="jatuh tempo 30 Agu" />
        </div>
      </div>
      <section class="bg-card overflow-hidden rounded-xl border shadow-2xs">
        <UiNotificationList :items="notifications" @select="emit('read', $event.id)" @mark-all-read="emit('read')">
          <template #footer><a href="#" class="text-primary font-medium">Lihat semua</a></template>
        </UiNotificationList>
      </section>
    </div>
  </div>
</template>
