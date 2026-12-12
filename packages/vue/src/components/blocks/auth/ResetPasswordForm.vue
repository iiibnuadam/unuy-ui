<script setup lang="ts">
import { computed, ref } from "vue"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import AuthHeading from "./AuthHeading.vue"

const props = withDefaults(defineProps<{
  loading?: boolean
  error?: string | null
  minLength?: number
}>(), { minLength: 8 })

const emit = defineEmits<{ submit: [password: string] }>()
const password = ref("")
const confirm = ref("")
const mismatch = computed(() => confirm.value.length > 0 && confirm.value !== password.value)

function submit() {
  if (password.value.length >= props.minLength && !mismatch.value) emit("submit", password.value)
}
</script>

<template>
  <div class="space-y-6">
    <AuthHeading title="Atur ulang password" :description="`Minimal ${minLength} karakter.`" />
    <Alert v-if="error" variant="destructive"><AlertDescription>{{ error }}</AlertDescription></Alert>
    <form class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="reset-password">Password baru</Label>
        <Input id="reset-password" v-model="password" type="password" required :minlength="minLength" autocomplete="new-password" />
      </div>
      <div class="space-y-2">
        <Label for="reset-confirm">Ulangi password</Label>
        <Input id="reset-confirm" v-model="confirm" type="password" required autocomplete="new-password" :aria-invalid="mismatch" />
        <p v-if="mismatch" class="text-destructive text-xs">Password tidak sama.</p>
      </div>
      <Button type="submit" class="w-full" :loading="loading">Simpan password</Button>
    </form>
  </div>
</template>
