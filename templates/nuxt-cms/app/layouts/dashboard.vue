<script setup lang="ts">
import { NuxtLink } from '#components'

const route = useRoute()
const { app, nav } = useAppConfig()
const { user, logout } = useAuth()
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
    :user="user ? { name: user.name, email: user.email, role: user.role } : undefined"
    :link="NuxtLink"
    :navigate="(to) => navigateTo(to)"
    @logout="logout"
  >
    <slot />
  </UiAppShell>
</template>
