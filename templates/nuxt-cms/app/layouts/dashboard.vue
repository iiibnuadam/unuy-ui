<script setup lang="ts">
import { NuxtLink } from '#components'
import { useAuthStore } from '#layers/base/stores/useAuthStore'

const route = useRoute()
const { app, nav } = useAppConfig()
const auth = useAuthStore()
// Each page sets its own: definePageMeta({ breadcrumbs: [...] })
const breadcrumbs = computed(() => route.meta.breadcrumbs ?? [])
</script>

<template>
  <UiAppShell
    :nav="nav"
    :current-path="route.path"
    :app-name="app.name"
    :app-subtitle="app.subtitle"
    :breadcrumbs="breadcrumbs"
    breadcrumb-separator="chevron"
    :user="auth.user ? { name: auth.user.name, email: auth.user.email, role: auth.user.role } : undefined"
    :link="NuxtLink"
    :navigate="(to) => navigateTo(to)"
    @logout="auth.logout"
  >
    <slot />
  </UiAppShell>
</template>
