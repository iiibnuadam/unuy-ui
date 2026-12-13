<script setup lang="ts">
// Template: login page. Nuxt: app/pages/login.vue with definePageMeta({ layout: 'auth' }) — or keep AuthLayout inline as here.
import type { LoginPayload } from '@unuy/vue/blocks/auth'
import { ref } from 'vue'

const loading = ref(false)
const error = ref<string | null>(null)

async function login(p: LoginPayload) {
  loading.value = true
  error.value = null
  await new Promise(r => setTimeout(r, 700))
  loading.value = false
  if (p.password !== 'unu') error.value = 'Email atau password salah. (Demo: kata sandi "unu")'
}
</script>

<template>
  <UiAuthLayout app-name="SIAKAD" tagline="Satu akun untuk seluruh layanan akademik UNU Yogyakarta.">
    <UiLoginForm :loading="loading" :error="error" forgot-href="#" sso-label="Masuk dengan SSO UNU" @submit="login" />
  </UiAuthLayout>
</template>
