<script setup lang="ts">
// Template: campus photo + email / Google sign-in, then module + role picker (SIAKAD SSO).
// Nuxt: app/pages/login.vue; the picker is ModulePickerPage (app/pages/pilih-modul.vue).
// Photo: copy public/img/unu-building.jpg from the starters, then image="/img/unu-building.jpg".
import { ref } from 'vue'
import ModulePickerPage from './ModulePickerPage.vue'

const step = ref<'login' | 'module'>('login')
</script>

<template>
  <ModulePickerPage v-if="step === 'module'" @back="step = 'login'" />

  <UiAuthLayout v-else variant="photo" app-name="SIAKAD" image="https://unuy-ui.ibnuadam.my.id/img/unu-building.jpg" image-alt="Gedung Universitas Nahdlatul Ulama Yogyakarta">
    <template #intro>
      <p class="text-muted-foreground">Selamat Datang</p>
      <h1 class="text-2xl font-semibold tracking-tight">Sistem Informasi Akademik UNU Yogyakarta</h1>
      <p class="text-muted-foreground max-w-md text-sm">Satu pintu untuk mengakses seluruh modul perkuliahan, data akademik, dan layanan kampus terpadu.</p>
    </template>

    <UiLoginForm description="" sso-label="Masuk dengan Google" @submit="step = 'module'" @sso="step = 'module'">
      <template #sso-icon>
        <svg viewBox="0 0 24 24" class="size-4" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z" /><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" /><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" /><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" /></svg>
      </template>
      <template #footer>
        <p class="text-muted-foreground text-center text-xs">Masuk dengan Google menggunakan email <span class="text-foreground font-medium whitespace-nowrap">@unu-jogja.ac.id</span> Anda</p>
      </template>
    </UiLoginForm>

    <template #footer>
      <p class="font-medium">Copyright © 2026 SIAKAD UNU Yogyakarta</p>
      <p class="uppercase">Direktorat Transformasi Digital · Universitas Nahdlatul Ulama Yogyakarta</p>
    </template>
  </UiAuthLayout>
</template>
