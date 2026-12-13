<script setup lang="ts">
import { AuthLayout } from '@unuy/vue/blocks/auth'
import { app } from '../nav'
</script>

<template>
  <!-- Campus photo left, welcome text + form right. variant="split" = green panel, "centered" = card. -->
  <AuthLayout variant="photo" :app-name="app.name" :app-subtitle="app.subtitle" image="/img/unu-building.jpg" image-alt="Gedung Universitas Nahdlatul Ulama Yogyakarta">
    <template #intro>
      <p class="text-muted-foreground">Selamat Datang</p>
      <h1 class="text-2xl font-semibold tracking-tight">{{ app.name }}</h1>
      <p class="text-muted-foreground max-w-md text-sm">{{ app.subtitle }}</p>
    </template>
    <slot />
  </AuthLayout>
</template>
