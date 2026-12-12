<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <UiErrorPage :code="error.statusCode" @retry="clearError({ redirect: $route.fullPath })" />
</template>
