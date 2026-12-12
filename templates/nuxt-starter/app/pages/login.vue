<script setup lang="ts">
import type { LoginPayload } from '@unuy/vue/blocks/auth'

definePageMeta({ layout: 'auth', public: true })

const { login } = useAuth()
const route = useRoute()
const loading = ref(false)
const error = ref<string | null>(null)

async function submit(payload: LoginPayload) {
  loading.value = true
  error.value = null
  try {
    await login({ email: payload.email, password: payload.password })
    await navigateTo((route.query.redirect as string) || '/dashboard')
  }
  catch (e: any) {
    error.value = e?.data?.message ?? 'Gagal masuk'
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <UiLoginForm
    :loading="loading"
    :error="error"
    description="Demo: email apa saja, password &quot;unu&quot;."
    forgot-href="#"
    @submit="submit"
  />
</template>
