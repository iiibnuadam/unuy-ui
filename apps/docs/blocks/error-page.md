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

`code`: 401, 403, 404, 500, 503 punya teks bawaan; kode lain memakai teks 500. Props `title`, `description`, `homeHref`, `homeLabel` untuk mengganti. `image` mengganti angka kode dengan ilustrasi (mis. halaman "Kendala Login"). Tombol "Coba lagi" muncul untuk kode ≥ 500 (emit `retry`).
