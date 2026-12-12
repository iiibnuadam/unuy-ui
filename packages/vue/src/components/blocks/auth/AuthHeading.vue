<script setup lang="ts">
defineProps<{ title: string, description?: string }>()
</script>

<template>
  <div class="space-y-1">
    <h1 class="text-foreground text-2xl font-semibold">{{ title }}</h1>
    <p v-if="description" class="text-muted-foreground text-sm">{{ description }}</p>
  </div>
</template>
