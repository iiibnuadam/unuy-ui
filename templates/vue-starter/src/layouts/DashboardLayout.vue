<script setup lang="ts">
import { AppShell } from '@unuy/vue/blocks/app-shell'
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { app, nav } from '../nav'

const route = useRoute()
const router = useRouter()
const breadcrumbs = computed(() => (route.meta.breadcrumbs as { title: string, to?: string }[] | undefined) ?? [])
</script>

<template>
  <AppShell
    :nav="nav"
    :current-path="route.path"
    :app-name="app.name"
    :app-subtitle="app.subtitle"
    :breadcrumbs="breadcrumbs"
    :user="{ name: 'Admin UNU', email: 'admin@unu-jogja.ac.id', role: 'Super Administrator' }"
    :link="RouterLink"
    :navigate="(to) => router.push(to)"
    @logout="router.push('/login')"
  >
    <slot />
  </AppShell>
</template>
