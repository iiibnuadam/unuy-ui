<script setup lang="ts">
// Public site frame: header + footer around every /berita page.
const { app } = useAppConfig()
const links = [
  { label: 'Beranda', href: '/' },
  ...CATEGORIES.slice(0, 3).map(c => ({ label: c, href: `/?kategori=${c}` })),
]
</script>

<template>
  <div class="bg-background text-foreground flex min-h-svh flex-col">
    <UiLandingNavbar :app-name="app.name" :app-subtitle="app.subtitle" :links="links" :cta="{ label: 'Admin', href: '/admin' }" />
    <main class="flex-1">
      <slot />
    </main>
    <UiLandingFooter
      :app-name="app.name"
      description="Berita dan pengumuman Universitas Nahdlatul Ulama Yogyakarta."
      :columns="[{ title: 'Kategori', links: CATEGORIES.map(c => ({ label: c, href: `/?kategori=${c}` })) }]"
    />
  </div>
</template>
