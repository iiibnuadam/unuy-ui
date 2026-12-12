<script setup lang="ts">
// Detail page pattern: HeaderDetail banner + tabs + edit dialog.
import type { TimelineItem } from '@unuy/vue/timeline'
import { CalendarDays, GraduationCap, Mail, Pencil } from '@lucide/vue'

const route = useRoute()
const id = Number(route.params.id)
const api = useStudentApi()

const { data: student, refresh } = await useAsyncData(`student-${id}`, () => api.get(id))
if (!student.value) throw createError({ statusCode: 404, message: 'Mahasiswa tidak ditemukan' })

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Akademik' }, { title: 'Mahasiswa', to: '/dashboard/students' }, { title: 'Detail' }] })
useHead({ title: () => student.value?.name ?? 'Mahasiswa' })

const formOpen = ref(false)
const history = computed<TimelineItem[]>(() => [
  { title: 'Data dibuat', date: formatDate(student.value!.createdAt, 'long'), tone: 'primary', user: { name: 'Admin UNU' } },
  { title: `Status: ${STUDENT_STATUS[student.value!.status].label}`, description: `Angkatan ${student.value!.angkatan}`, tone: 'success' },
])
</script>

<template>
  <div v-if="student" class="space-y-6">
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

    <StudentsFormDialog v-model:open="formOpen" :student="student" @saved="refresh()" />
  </div>
</template>
