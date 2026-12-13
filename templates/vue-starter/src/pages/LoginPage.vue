<script setup lang="ts">
import type { LoginPayload } from '@unuy/vue/blocks/auth'
import { LoginForm } from '@unuy/vue/blocks/auth'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const { login } = useAuth()
const route = useRoute()
const router = useRouter()
const loading = ref(false)
const error = ref<string | null>(null)

async function submit(payload: LoginPayload) {
  loading.value = true
  error.value = null
  try {
    await login({ email: payload.email, password: payload.password })
    router.push((route.query.redirect as string) || '/dashboard')
  }
  catch (e) {
    error.value = (e as Error).message
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <LoginForm :loading="loading" :error="error" description="Demo: email apa saja, kata sandi &quot;unu&quot;." forgot-href="#" @submit="submit" />
</template>
