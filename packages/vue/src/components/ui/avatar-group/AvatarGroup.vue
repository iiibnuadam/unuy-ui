<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'

interface AvatarGroupProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<AvatarGroupProps>()
</script>

<template>
  <div :class="cn('flex -space-x-2', props.class)">
    <slot />
  </div>
</template>
