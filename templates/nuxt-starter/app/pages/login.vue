<script setup lang="ts">
import type { LoginPayload } from '@unuy/vue/blocks/auth'

definePageMeta({ layout: 'auth' })

const loading = ref(false)
const error = ref<string | null>(null)

async function login(payload: LoginPayload) {
  loading.value = true
  error.value = null
  try {
    // TODO: call your auth API with payload.email / payload.password
    await new Promise(r => setTimeout(r, 500))
    await navigateTo('/dashboard')
  }
  catch (e) {
    error.value = e instanceof Error ? e.message : 'Gagal masuk'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <UiLoginForm :loading="loading" :error="error" sso-label="Masuk dengan SSO UNU" @submit="login" @sso="navigateTo('/sso', { external: true })" />
</template>
