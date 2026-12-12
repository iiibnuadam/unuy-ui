<script setup lang="ts">
import { AuthLayout } from '@unuy/vue/blocks/auth'
import { app } from '../nav'
</script>

<template>
  <AuthLayout :app-name="app.name" :app-subtitle="app.subtitle" tagline="Satu akun untuk seluruh layanan akademik.">
    <slot />
  </AuthLayout>
</template>
