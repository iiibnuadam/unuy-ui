<script setup lang="ts">
// "/" → dashboard (the auth middleware sends guests to /login).
// Want a public landing page instead? Add definePageMeta({ public: true }) and build it from
// <UiLandingNavbar>, <UiHeroSection>, <UiFeatureGrid> … or the campus blocks <UiCampusHero> …
await navigateTo('/dashboard', { replace: true })
</script>

<template>
  <div />
</template>
