<script setup lang="ts">
import { LayoutDashboard } from '@lucide/vue'
import { EmptyState } from '@unuy/vue/empty-state'
import { PageHeader } from '@unuy/vue/page-header'
</script>

<template>
  <PageHeader title="Dashboard" description="Ringkasan aplikasi" :icon="LayoutDashboard" />
  <EmptyState title="Mulai dari sini" description="Tambahkan halaman di src/pages dan menu di src/nav.ts." />
</template>
