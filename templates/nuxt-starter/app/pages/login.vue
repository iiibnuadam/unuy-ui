<script setup lang="ts">
import type { LoginPayload } from '@unuy/vue/blocks/auth'
import { useAuthStore } from '#layers/base/stores/useAuthStore'

definePageMeta({ layout: 'auth', public: true })
useSeoMeta({ title: 'Masuk', robots: 'noindex' })

const auth = useAuthStore()
const route = useRoute()
const loading = ref(false)
const error = ref<string | null>(null)

async function submit(payload: LoginPayload) {
  loading.value = true
  error.value = null
  try {
    await auth.login({ email: payload.email, password: payload.password })
    await navigateTo((route.query.redirect as string) || useAppConfig().app.home)
  }
  catch (e) {
    error.value = (e as { data?: { message?: string } }).data?.message ?? 'Gagal masuk'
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
    description="Demo: email apa saja, kata sandi &quot;unu&quot;."
    forgot-href="#"
    @submit="submit"
  />
</template>
