<script setup lang="ts">
// Template: dashboard — stats, active-period alert, recent activity, quick links.
// Nuxt: app/pages/dashboard/index.vue
import { BookOpen, CalendarClock, ClipboardList, GraduationCap, LayoutDashboard, Users } from '@lucide/vue'

const activity = [
  { who: 'Siti Nurhaliza', what: 'mengunggah RPKPS Basis Data', when: '5 menit lalu' },
  { who: 'Rizky Pratama', what: 'mengisi nilai Struktur Data', when: '1 jam lalu' },
  { who: 'Dewi Lestari', what: 'mengajukan cuti akademik', when: 'Kemarin' },
]
</script>

<template>
  <UiPageHeader title="Dashboard" description="Semester Ganjil 2026/2027" :icon="LayoutDashboard" />
  <div class="space-y-6">
    <UiAlert variant="info">
      <CalendarClock />
      <UiAlertTitle>Periode pengisian KRS</UiAlertTitle>
      <UiAlertDescription>Dibuka 1–14 Agustus 2026. 312 mahasiswa belum mengisi.</UiAlertDescription>
    </UiAlert>
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <UiStatCard label="Mahasiswa aktif" value="4.218" :icon="GraduationCap" :change="5.2" hint="dari semester lalu" />
      <UiStatCard label="Dosen" value="186" :icon="Users" :change="1.1" hint="dari semester lalu" />
      <UiStatCard label="Kelas berjalan" value="642" :icon="BookOpen" />
      <UiStatCard label="KRS belum disetujui" value="57" :icon="ClipboardList" :change="-12" hint="minggu ini" />
    </div>
    <div class="grid gap-4 lg:grid-cols-3">
      <UiCard class="lg:col-span-2">
        <UiCardHeader><UiCardTitle>Aktivitas terbaru</UiCardTitle></UiCardHeader>
        <UiCardContent>
          <ul class="divide-y">
            <li v-for="a in activity" :key="a.what" class="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <UiAvatar class="size-8"><UiAvatarFallback>{{ a.who.slice(0, 2).toUpperCase() }}</UiAvatarFallback></UiAvatar>
              <p class="flex-1 text-sm"><span class="font-medium">{{ a.who }}</span> {{ a.what }}</p>
              <span class="text-muted-foreground text-xs">{{ a.when }}</span>
            </li>
          </ul>
        </UiCardContent>
      </UiCard>
      <UiCard>
        <UiCardHeader><UiCardTitle>Progres pengisian nilai</UiCardTitle><UiCardDescription>Per fakultas</UiCardDescription></UiCardHeader>
        <UiCardContent class="space-y-4">
          <div v-for="[f, v] in [['Teknologi', 82], ['Ekonomi', 64], ['Pendidikan', 45]]" :key="f" class="space-y-1.5">
            <div class="flex justify-between text-sm"><span>{{ f }}</span><span class="text-muted-foreground">{{ v }}%</span></div>
            <UiProgress :model-value="Number(v)" />
          </div>
        </UiCardContent>
      </UiCard>
    </div>
  </div>
</template>
