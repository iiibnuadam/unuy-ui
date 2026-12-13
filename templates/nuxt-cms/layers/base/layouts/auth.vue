<script setup lang="ts">
const { app } = useAppConfig()
</script>

<template>
  <UiAuthLayout :app-name="app.name" :app-subtitle="app.subtitle" tagline="Satu akun untuk seluruh layanan akademik.">
    <slot />
  </UiAuthLayout>
</template>
