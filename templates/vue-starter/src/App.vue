<script setup lang="ts">
import { ConfirmDialogProvider } from '@unuy/vue/confirm-dialog'
import { LoaderProvider } from '@unuy/vue/loader'
import { Toaster } from '@unuy/vue/sonner'
import { RouterView, useRoute } from 'vue-router'
import AuthLayout from './layouts/AuthLayout.vue'
import DashboardLayout from './layouts/DashboardLayout.vue'

const route = useRoute()
</script>

<template>
  <RouterView v-if="route.meta.layout === 'blank'" />
  <AuthLayout v-else-if="route.meta.layout === 'auth'"><RouterView /></AuthLayout>
  <DashboardLayout v-else><RouterView /></DashboardLayout>
  <ConfirmDialogProvider />
  <LoaderProvider />
  <Toaster rich-colors position="top-right" />
</template>
