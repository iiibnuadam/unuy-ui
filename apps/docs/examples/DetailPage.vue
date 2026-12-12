<script setup lang="ts">
// Template: detail page — banner + summary cards + tabs.
// Nuxt: app/pages/dashboard/curriculums/[id].vue
import { BookOpen, Download, Layers, Pencil, Target } from '@lucide/vue'

const courses = [
  { code: 'IF101', name: 'Algoritma dan Pemrograman', sks: 4, semester: 1 },
  { code: 'IF102', name: 'Matematika Diskrit', sks: 3, semester: 1 },
  { code: 'IF201', name: 'Struktur Data', sks: 4, semester: 2 },
  { code: 'IF202', name: 'Basis Data', sks: 3, semester: 2 },
]
</script>

<template>
  <div class="space-y-6">
    <UiHeaderDetail title="Kurikulum Merdeka 2024" subtitle="Program Studi Informatika · Berlaku mulai 2024/2025" back>
      <template #badges>
        <UiBadge variant="secondary">Aktif</UiBadge>
        <UiBadge variant="outline" class="border-white/40 text-white">S1</UiBadge>
      </template>
      <template #actions>
        <UiButton variant="secondary"><Download /> Unduh</UiButton>
        <UiButton variant="secondary"><Pencil /> Ubah</UiButton>
      </template>
    </UiHeaderDetail>

    <div class="grid gap-4 sm:grid-cols-3">
      <UiStatCard label="Total SKS" value="144" :icon="Layers" />
      <UiStatCard label="Mata kuliah" value="58" :icon="BookOpen" />
      <UiStatCard label="CPL" value="12" :icon="Target" />
    </div>

    <UiTabs default-value="courses">
      <UiTabsList>
        <UiTabsTrigger value="courses">Mata Kuliah</UiTabsTrigger>
        <UiTabsTrigger value="cpl">CPL</UiTabsTrigger>
        <UiTabsTrigger value="info">Informasi</UiTabsTrigger>
      </UiTabsList>
      <UiTabsContent value="courses" class="mt-4">
        <div class="bg-card overflow-hidden rounded-lg border shadow-xs">
          <UiTable>
            <UiTableHeader>
              <UiTableRow>
                <UiTableHead>Kode</UiTableHead><UiTableHead>Nama</UiTableHead><UiTableHead class="text-right">SKS</UiTableHead><UiTableHead class="text-right">Semester</UiTableHead>
              </UiTableRow>
            </UiTableHeader>
            <UiTableBody>
              <UiTableRow v-for="c in courses" :key="c.code">
                <UiTableCell class="font-medium">{{ c.code }}</UiTableCell><UiTableCell>{{ c.name }}</UiTableCell>
                <UiTableCell class="text-right">{{ c.sks }}</UiTableCell><UiTableCell class="text-right">{{ c.semester }}</UiTableCell>
              </UiTableRow>
            </UiTableBody>
          </UiTable>
        </div>
      </UiTabsContent>
      <UiTabsContent value="cpl" class="mt-4">
        <UiEmptyState title="Belum Ada CPL" description="Tambahkan capaian pembelajaran lulusan untuk kurikulum ini." />
      </UiTabsContent>
      <UiTabsContent value="info" class="mt-4">
        <UiCard>
          <UiCardContent class="grid gap-4 sm:grid-cols-2">
            <div><p class="text-muted-foreground text-xs">Program studi</p><p class="font-medium">Informatika</p></div>
            <div><p class="text-muted-foreground text-xs">Tahun berlaku</p><p class="font-medium">2024/2025</p></div>
            <div><p class="text-muted-foreground text-xs">Dibuat oleh</p><p class="font-medium">Ahmad Fauzi</p></div>
            <div><p class="text-muted-foreground text-xs">Terakhir diubah</p><p class="font-medium">12 Desember 2026</p></div>
          </UiCardContent>
        </UiCard>
      </UiTabsContent>
    </UiTabs>
  </div>
</template>
