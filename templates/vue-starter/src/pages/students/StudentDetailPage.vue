<script setup lang="ts">
// Detail page pattern: HeaderDetail banner + tabs + edit dialog.
import type { TimelineItem } from '@unuy/vue/timeline'
import { CalendarDays, GraduationCap, Mail, Pencil } from '@lucide/vue'
import { ErrorPage } from '@unuy/vue/blocks/error-page'
import { Button } from '@unuy/vue/button'
import { Card, CardContent } from '@unuy/vue/card'
import { HeaderDetail } from '@unuy/vue/header-detail'
import { Skeleton } from '@unuy/vue/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@unuy/vue/tabs'
import { Timeline } from '@unuy/vue/timeline'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { studentApi } from '@/api/students'
import StudentFormDialog from '@/components/students/StudentFormDialog.vue'
import { useAsync } from '@/composables/useAsync'
import { formatDate } from '@/utils/format'
import { STUDENT_STATUS } from '@/utils/student'

const props = defineProps<{ id: number }>() // from the route: props: r => ({ id: Number(r.params.id) })
const router = useRouter()
const { data: student, loading, error, refresh } = useAsync(() => studentApi.get(props.id), [() => props.id])

const formOpen = ref(false)
const history = computed<TimelineItem[]>(() => student.value
  ? [
      { title: 'Data dibuat', date: formatDate(student.value.createdAt, 'long'), tone: 'primary', user: { name: 'Admin UNU' } },
      { title: `Status: ${STUDENT_STATUS[student.value.status].label}`, description: `Angkatan ${student.value.angkatan}`, tone: 'success' },
    ]
  : [])
</script>

<template>
  <ErrorPage v-if="error" :code="404" :description="error" home-href="/students" />
  <Skeleton v-else-if="loading && !student" class="h-36 rounded-2xl" />
  <div v-else-if="student" class="space-y-6">
    <HeaderDetail
      :title="student.name"
      :subtitle="`${student.nim} · ${student.prodi}`"
      back
      :fields="[
        { label: 'Status', value: STUDENT_STATUS[student.status].label },
        { label: 'Email', value: student.email, icon: Mail },
        { label: 'Angkatan', value: String(student.angkatan), icon: GraduationCap },
        { label: 'Ditambahkan', value: formatDate(student.createdAt), icon: CalendarDays },
      ]"
      @back="router.push('/students')"
    >
      <template #actions>
        <Button variant="outline" size="sm" @click="formOpen = true"><Pencil /> Ubah</Button>
      </template>
    </HeaderDetail>

    <Tabs default-value="biodata">
      <TabsList variant="underline">
        <TabsTrigger value="biodata">Biodata</TabsTrigger>
        <TabsTrigger value="riwayat" :count="history.length">Riwayat</TabsTrigger>
      </TabsList>
      <TabsContent value="biodata">
        <Card>
          <CardContent>
            <dl class="grid gap-4 text-sm sm:grid-cols-2">
              <div v-for="[label, value] in [['NIM', student.nim], ['Nama', student.name], ['Email', student.email], ['Program studi', student.prodi], ['Angkatan', student.angkatan]]" :key="label">
                <dt class="text-muted-foreground text-xs">{{ label }}</dt>
                <dd class="font-medium">{{ value }}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="riwayat">
        <Card><CardContent><Timeline :items="history" /></CardContent></Card>
      </TabsContent>
    </Tabs>

    <StudentFormDialog v-model:open="formOpen" :student="student" @saved="refresh()" />
  </div>
</template>
