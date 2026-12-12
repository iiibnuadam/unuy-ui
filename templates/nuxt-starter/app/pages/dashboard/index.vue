<script setup lang="ts">
import { LayoutDashboard } from '@lucide/vue'

definePageMeta({ layout: 'dashboard', breadcrumbs: [{ title: 'Dashboard' }] })
</script>

<template>
  <UiPageHeader title="Dashboard" description="Ringkasan aplikasi" :icon="LayoutDashboard" />
  <UiEmptyState title="Mulai dari sini" description="Tambahkan halaman di app/pages/dashboard/ dan menu di app/app.config.ts." />
</template>
