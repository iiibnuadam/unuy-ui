<script setup lang="ts">
import type { LoginPayload } from '@unuy/vue/blocks/auth'
import { LoginForm } from '@unuy/vue/blocks/auth'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const loading = ref(false)

async function login(_payload: LoginPayload) {
  loading.value = true
  // TODO: call your auth API
  await new Promise(r => setTimeout(r, 500))
  loading.value = false
  router.push('/dashboard')
}
</script>

<template>
  <LoginForm :loading="loading" @submit="login" />
</template>
