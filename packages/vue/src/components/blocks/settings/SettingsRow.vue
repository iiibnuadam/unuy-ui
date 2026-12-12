<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  /** id of the control, so clicking the title focuses/toggles it. */
  for?: string
}>()
</script>

<template>
  <div class="flex items-center justify-between gap-6 py-4">
    <div class="min-w-0">
      <label :for="$props.for" class="block text-sm font-semibold">{{ title }}</label>
      <p v-if="description" class="text-muted-foreground mt-1 text-xs">{{ description }}</p>
    </div>
    <div class="shrink-0">
      <slot />
    </div>
  </div>
</template>
