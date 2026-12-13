<script setup lang="ts">
// Detail page pattern: HeaderDetail banner + tabs + edit dialog.
import type { TimelineItem } from '@unuy/vue/timeline'
import { CalendarDays, GraduationCap, Mail, Pencil } from '@lucide/vue'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Mahasiswa', to: '/dashboard/students' }, { title: 'Detail' }] })

const id = Number(useRoute().params.id)
const { data: student, isPending, error } = useStudent(id)
useSeoMeta({ title: () => student.value?.name ?? 'Mahasiswa' })

const formOpen = ref(false)
const history = computed<TimelineItem[]>(() => student.value
  ? [
      { title: 'Data dibuat', date: formatDate(student.value.createdAt, 'long'), tone: 'primary', user: { name: 'Admin UNU' } },
      { title: `Status: ${STUDENT_STATUS[student.value.status].label}`, description: `Angkatan ${student.value.angkatan}`, tone: 'success' },
    ]
  : [])
</script>

<template>
  <div v-if="isPending" class="space-y-6">
    <UiSkeleton class="h-40 w-full rounded-2xl" />
    <UiSkeleton class="h-64 w-full rounded-xl" />
  </div>

  <UiEmptyState
    v-else-if="error || !student"
    variant="search"
    title="Mahasiswa tidak ditemukan"
    description="Data mungkin sudah dihapus."
  >
    <UiButton variant="outline" @click="navigateTo('/dashboard/students')">Kembali ke daftar</UiButton>
  </UiEmptyState>

  <div v-else class="space-y-6">
    <UiHeaderDetail
      :title="student.name"
      :subtitle="`${student.nim} · ${student.prodi}`"
      back
      :fields="[
        { label: 'Status', value: STUDENT_STATUS[student.status].label },
        { label: 'Email', value: student.email, icon: Mail },
        { label: 'Angkatan', value: String(student.angkatan), icon: GraduationCap },
        { label: 'Ditambahkan', value: formatDate(student.createdAt), icon: CalendarDays },
      ]"
      @back="navigateTo('/dashboard/students')"
    >
      <template #actions>
        <UiButton variant="outline" size="sm" @click="formOpen = true"><Pencil /> Ubah</UiButton>
      </template>
    </UiHeaderDetail>

    <UiTabs default-value="biodata">
      <UiTabsList variant="underline">
        <UiTabsTrigger value="biodata">Biodata</UiTabsTrigger>
        <UiTabsTrigger value="riwayat" :count="history.length">Riwayat</UiTabsTrigger>
      </UiTabsList>
      <UiTabsContent value="biodata">
        <UiCard>
          <UiCardContent>
            <dl class="grid gap-4 text-sm sm:grid-cols-2">
              <div v-for="[label, value] in [['NIM', student.nim], ['Nama', student.name], ['Email', student.email], ['Program studi', student.prodi], ['Angkatan', student.angkatan]]" :key="label">
                <dt class="text-muted-foreground text-xs">{{ label }}</dt>
                <dd class="font-medium">{{ value }}</dd>
              </div>
            </dl>
          </UiCardContent>
        </UiCard>
      </UiTabsContent>
      <UiTabsContent value="riwayat">
        <UiCard><UiCardContent><UiTimeline :items="history" /></UiCardContent></UiCard>
      </UiTabsContent>
    </UiTabs>

    <StudentFormDialog v-model:open="formOpen" :student="student" />
  </div>
</template>
