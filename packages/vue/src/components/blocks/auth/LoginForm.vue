<script setup lang="ts">
import { reactive, ref } from "vue"
import { Eye, EyeOff } from "@lucide/vue"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import AuthHeading from "./AuthHeading.vue"

export interface LoginPayload {
  email: string
  password: string
  remember: boolean
}

withDefaults(defineProps<{
  title?: string
  description?: string
  loading?: boolean
  error?: string | null
  /** Label for the SSO button; hidden if not set. */
  ssoLabel?: string
  /** Link for "Lupa password?" — hidden if not set. */
  forgotHref?: string
  identifierLabel?: string
}>(), {
  title: "Masuk",
  description: "Masuk menggunakan akun kampus Anda.",
  identifierLabel: "Email",
})

const emit = defineEmits<{ submit: [payload: LoginPayload], sso: [] }>()

const form = reactive<LoginPayload>({ email: "", password: "", remember: false })
const show = ref(false)
</script>

<template>
  <div class="space-y-6">
    <AuthHeading :title="title" :description="description" />

    <Alert v-if="error" variant="destructive">
      <AlertDescription>{{ error }}</AlertDescription>
    </Alert>

    <form class="space-y-4" @submit.prevent="emit('submit', { ...form })">
      <div class="space-y-2">
        <Label for="login-email">{{ identifierLabel }}</Label>
        <Input id="login-email" v-model="form.email" type="email" autocomplete="username" required placeholder="nama@unu-jogja.ac.id" />
      </div>
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <Label for="login-password">Kata Sandi</Label>
          <a v-if="forgotHref" :href="forgotHref" class="text-primary text-xs hover:underline">Lupa kata sandi?</a>
        </div>
        <div class="relative">
          <Input id="login-password" v-model="form.password" :type="show ? 'text' : 'password'" autocomplete="current-password" required placeholder="Masukkan kata sandi" class="pr-10" />
          <button type="button" :aria-label="show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'" class="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2" @click="show = !show">
            <EyeOff v-if="show" class="size-4" />
            <Eye v-else class="size-4" />
          </button>
        </div>
      </div>
      <label class="flex items-center gap-2 text-sm">
        <Checkbox v-model="form.remember" /> Ingat saya
      </label>
      <Button type="submit" class="w-full" :loading="loading">Masuk</Button>
    </form>

    <template v-if="ssoLabel">
      <div class="flex items-center gap-3">
        <Separator class="flex-1" /><span class="text-muted-foreground text-xs font-semibold tracking-wider uppercase">atau</span><Separator class="flex-1" />
      </div>
      <Button variant="outline" class="w-full" :disabled="loading" @click="emit('sso')">
        <slot name="sso-icon" />
        {{ ssoLabel }}
      </Button>
    </template>

    <slot name="footer" />
  </div>
</template>
