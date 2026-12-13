<script setup lang="ts">
import { AppShell } from '@unuy/vue/blocks/app-shell'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { app, nav } from '@/nav'

const route = useRoute()
const router = useRouter()
const { user, logout } = useAuth()
</script>

<template>
  <AppShell
    :nav="nav"
    :current-path="route.path"
    :app-name="app.name"
    :app-subtitle="app.subtitle"
    :breadcrumbs="route.meta.breadcrumbs ?? []"
    breadcrumb-separator="chevron"
    :user="user ?? undefined"
    :link="RouterLink"
    :navigate="(to) => router.push(to)"
    @logout="logout"
  >
    <slot />
  </AppShell>
</template>
