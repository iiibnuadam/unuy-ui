<script setup lang="ts">
// <html lang>, hreflang alternates and og:locale for the current language.
const head = useLocaleHead()
useHead(() => ({ htmlAttrs: head.value.htmlAttrs, link: head.value.link, meta: head.value.meta }))
</script>

<template>
  <NuxtPage />
  <ClientOnly>
    <UiToaster rich-colors position="top-right" />
  </ClientOnly>
</template>
