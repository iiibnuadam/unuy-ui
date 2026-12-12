<script setup lang="ts">
import { NuxtLink } from '#components'

const route = useRoute()
const { app, nav } = useAppConfig()

// Pages set breadcrumbs with: definePageMeta({ breadcrumbs: [{ title: 'Pengguna' }] })
const breadcrumbs = computed(() => (route.meta.breadcrumbs as { title: string, to?: string }[] | undefined) ?? [])

function logout() {
  // TODO: clear session
  navigateTo('/login')
}
</script>

<template>
  <UiAppShell
    :nav="nav"
    :current-path="route.path"
    :app-name="app.name"
    :app-subtitle="app.subtitle"
    :breadcrumbs="breadcrumbs"
    :user="{ name: 'Admin UNU', email: 'admin@unu-jogja.ac.id', role: 'Super Administrator' }"
    :link="NuxtLink"
    :navigate="(to) => navigateTo(to)"
    @logout="logout"
  >
    <slot />
  </UiAppShell>
</template>
