<script setup lang="ts">
import Loader from "./Loader.vue"
import { loaderState } from "./useLoader"

defineProps<{ variant?: "logo" | "illustration" }>()
</script>

<template>
  <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition-opacity duration-150" leave-active-class="transition-opacity duration-150">
    <Loader v-if="loaderState.count > 0" fullscreen :variant="variant" :title="loaderState.title" :description="loaderState.description" />
  </Transition>
</template>
