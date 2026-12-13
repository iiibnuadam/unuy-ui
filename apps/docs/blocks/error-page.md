# Error Page

<Demo src="/preview/error" :height="420" />

```vue
<!-- Nuxt: app/error.vue -->
<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>

<template>
  <UiErrorPage :code="error.statusCode" @retry="clearError({ redirect: $route.fullPath })" />
</template>
```

`code`: 401, 403, 404, 500 and 503 have built-in text; other codes use the 500 text. Override it with the `title`, `description`, `homeHref` and `homeLabel` props. `illustration` (a [standard illustration](/components/illustration) name) or `image` (your own URL) replaces the code number with a picture, e.g. a "Login problem" page. A "Try again" button shows for codes ≥ 500 (emits `retry`).
