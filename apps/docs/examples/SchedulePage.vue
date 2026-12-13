<script setup lang="ts">
// Template: weekly class schedule — PageHeader + WeeklySchedule (agenda list on mobile).
import type { ScheduleEvent } from '@unuy/vue/blocks/schedule'
import { CalendarDays, Download } from '@lucide/vue'
import { ref } from 'vue'

const events: ScheduleEvent[] = [
  { id: 1, day: 0, start: '07:30', end: '09:10', title: 'Algoritma & Struktur Data', subtitle: 'Dr. Ahmad Fauzi', room: 'R. 3.02' },
  { id: 2, day: 0, start: '13:00', end: '14:40', title: 'Basis Data', subtitle: 'Nur Aini, M.Kom.', room: 'Lab 2', tone: 'info' },
  { id: 3, day: 1, start: '09:20', end: '11:00', title: 'Kalkulus II', subtitle: 'Drs. Hartono', room: 'R. 2.01', tone: 'warning' },
  { id: 4, day: 2, start: '07:30', end: '10:00', title: 'Praktikum Pemrograman Web', subtitle: 'Asisten: Rizki', room: 'Lab 1', tone: 'success' },
  { id: 5, day: 2, start: '13:00', end: '14:40', title: 'Aswaja', subtitle: 'KH. Muhammad Ilyas', room: 'Aula' },
  { id: 6, day: 3, start: '10:10', end: '11:50', title: 'Jaringan Komputer', subtitle: 'Fajar Nugroho, M.T.', room: 'R. 3.04', tone: 'info' },
  { id: 7, day: 3, start: '15:00', end: '16:40', title: 'Etika Profesi', subtitle: 'Dra. Laila', room: 'R. 1.05' },
  { id: 8, day: 4, start: '08:00', end: '09:40', title: 'Statistika', subtitle: 'Dr. Wahyu', room: 'R. 2.03', tone: 'warning' },
  { id: 9, day: 5, start: '09:00', end: '11:30', title: 'UTS Susulan', room: 'Ruang Ujian', tone: 'destructive' },
]
const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const picked = ref<ScheduleEvent>()
</script>

<template>
  <div class="space-y-6">
    <UiPageHeader title="Jadwal Kuliah" description="Semester Ganjil 2026/2027 · 21 SKS" :icon="CalendarDays">
      <template #actions>
        <UiButton variant="outline"><Download /> Unduh PDF</UiButton>
      </template>
    </UiPageHeader>
    <UiWeeklySchedule :events="events" @select="picked = $event" />
    <UiDialog :open="!!picked" @update:open="picked = undefined">
      <UiDialogContent class="sm:max-w-md">
        <UiDialogHeader>
          <UiDialogTitle>{{ picked?.title }}</UiDialogTitle>
          <UiDialogDescription>{{ picked && `${DAYS[picked.day]}, ${picked.start}–${picked.end}` }}</UiDialogDescription>
        </UiDialogHeader>
        <dl class="grid grid-cols-[100px_1fr] gap-2 text-sm">
          <dt class="text-muted-foreground">Ruang</dt><dd>{{ picked?.room ?? '—' }}</dd>
          <dt class="text-muted-foreground">Pengampu</dt><dd>{{ picked?.subtitle ?? '—' }}</dd>
        </dl>
      </UiDialogContent>
    </UiDialog>
  </div>
</template>
