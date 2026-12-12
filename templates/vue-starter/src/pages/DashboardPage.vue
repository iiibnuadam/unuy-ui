<script setup lang="ts">
import type { ColumnDef } from '@unuy/vue/data-table'
import type { Student } from '@/types'
import { GraduationCap, LayoutDashboard, PauseCircle, UserCheck, Users } from '@lucide/vue'
import { Badge } from '@unuy/vue/badge'
import { Button } from '@unuy/vue/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@unuy/vue/card'
import { DataTable } from '@unuy/vue/data-table'
import { PageHeader } from '@unuy/vue/page-header'
import { StatCard } from '@unuy/vue/stat-card'
import { h } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAsync } from '@/composables/useAsync'
import { studentApi } from '@/api/students'
import { formatDate, formatNumber } from '@/utils/format'
import { STUDENT_STATUS } from '@/utils/student'

const router = useRouter()
const { data: stats, loading } = useAsync(() => studentApi.stats())

const columns: ColumnDef<Student>[] = [
  { accessorKey: 'nim', header: 'NIM', enableSorting: false },
  { accessorKey: 'name', header: 'Nama', enableSorting: false },
  { accessorKey: 'prodi', header: 'Program Studi', enableSorting: false },
  { accessorKey: 'status', header: 'Status', enableSorting: false, cell: ({ row }) => h(Badge, { variant: STUDENT_STATUS[row.original.status].variant, size: 'sm' }, () => STUDENT_STATUS[row.original.status].label) },
  { accessorKey: 'createdAt', header: 'Ditambahkan', enableSorting: false, cell: ({ row }) => formatDate(row.original.createdAt) },
]
</script>

<template>
  <PageHeader title="Dashboard" description="Ringkasan data mahasiswa" :icon="LayoutDashboard" />

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <StatCard label="Total mahasiswa" :value="formatNumber(stats?.total ?? 0)" :icon="Users" :loading="loading" href="/students" />
    <StatCard label="Aktif" :value="formatNumber(stats?.active ?? 0)" :icon="UserCheck" :loading="loading" />
    <StatCard label="Cuti" :value="formatNumber(stats?.leave ?? 0)" :icon="PauseCircle" :loading="loading" />
    <StatCard label="Lulus" :value="formatNumber(stats?.graduated ?? 0)" :icon="GraduationCap" :loading="loading" />
  </div>

  <Card class="mt-6">
    <CardHeader>
      <CardTitle>Baru ditambahkan</CardTitle>
      <CardDescription>5 mahasiswa terakhir</CardDescription>
      <CardAction><Button variant="outline" size="sm" as-child><RouterLink to="/students">Lihat semua</RouterLink></Button></CardAction>
    </CardHeader>
    <CardContent>
      <DataTable :columns="columns" :data="stats?.recent ?? []" :loading="loading" hide-footer @row-click="(s: Student) => router.push(`/students/${s.id}`)" />
    </CardContent>
  </Card>
</template>
