<script setup lang="ts">
import type { ColumnDef } from '@unuy/vue/data-table'
import { GraduationCap, LayoutDashboard, PauseCircle, UserCheck, Users } from '@lucide/vue'
import { Badge } from '@unuy/vue/badge'
import { h } from 'vue'
import type { Student } from '#layers/students/types/student.type'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Dashboard' }] })

useSeoMeta({ title: 'Dashboard' })

// The root app composes features: it may use any layer's composables (layers never use the app).
const { data: stats, isPending: pending } = useStudentStats()

const columns: ColumnDef<Student>[] = [
  { accessorKey: 'nim', header: 'NIM', enableSorting: false },
  { accessorKey: 'name', header: 'Nama', enableSorting: false },
  { accessorKey: 'prodi', header: 'Program Studi', enableSorting: false },
  { accessorKey: 'status', header: 'Status', enableSorting: false, cell: ({ row }) => h(Badge, { variant: STUDENT_STATUS[row.original.status].variant, size: 'sm' }, () => STUDENT_STATUS[row.original.status].label) },
  { accessorKey: 'createdAt', header: 'Ditambahkan', enableSorting: false, cell: ({ row }) => formatDate(row.original.createdAt) },
]
</script>

<template>
  <UiPageHeader title="Dashboard" description="Ringkasan data mahasiswa" :icon="LayoutDashboard" />

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <UiStatCard label="Total mahasiswa" :value="formatNumber(stats?.total ?? 0)" :icon="Users" :loading="pending" href="/dashboard/students" />
    <UiStatCard label="Aktif" :value="formatNumber(stats?.active ?? 0)" :icon="UserCheck" :loading="pending" />
    <UiStatCard label="Cuti" :value="formatNumber(stats?.leave ?? 0)" :icon="PauseCircle" :loading="pending" />
    <UiStatCard label="Lulus" :value="formatNumber(stats?.graduated ?? 0)" :icon="GraduationCap" :loading="pending" />
  </div>

  <UiCard class="mt-6">
    <UiCardHeader>
      <UiCardTitle>Baru ditambahkan</UiCardTitle>
      <UiCardDescription>5 mahasiswa terakhir</UiCardDescription>
      <UiCardAction><UiButton variant="outline" size="sm" as-child><NuxtLink to="/dashboard/students">Lihat semua</NuxtLink></UiButton></UiCardAction>
    </UiCardHeader>
    <UiCardContent>
      <UiDataTable :columns="columns" :data="stats?.recent ?? []" :loading="pending" hide-footer @row-click="(s: Student) => navigateTo(`/dashboard/students/${s.id}`)" />
    </UiCardContent>
  </UiCard>
</template>
