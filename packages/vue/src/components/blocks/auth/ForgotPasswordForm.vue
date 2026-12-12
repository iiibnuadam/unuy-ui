<script setup lang="ts">
import { ref } from "vue"
import { ArrowLeft, MailCheck } from "@lucide/vue"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import AuthHeading from "./AuthHeading.vue"

withDefaults(defineProps<{
  loading?: boolean
  /** Show the "email sent" state. */
  sent?: boolean
  error?: string | null
  backHref?: string
}>(), { backHref: "/login" })

const emit = defineEmits<{ submit: [email: string] }>()
const email = ref("")
</script>

<template>
  <div class="space-y-6">
    <AuthHeading title="Lupa password" description="Masukkan email Anda, kami kirimkan tautan untuk mengatur ulang password." />
    <Alert v-if="sent" variant="success">
      <MailCheck />
      <AlertTitle>Email terkirim</AlertTitle>
      <AlertDescription>Periksa kotak masuk {{ email }}.</AlertDescription>
    </Alert>
    <Alert v-if="error" variant="destructive"><AlertDescription>{{ error }}</AlertDescription></Alert>
    <form class="space-y-4" @submit.prevent="emit('submit', email)">
      <div class="space-y-2">
        <Label for="forgot-email">Email</Label>
        <Input id="forgot-email" v-model="email" type="email" required autocomplete="email" />
      </div>
      <Button type="submit" class="w-full" :loading="loading">Kirim tautan</Button>
    </form>
    <a :href="backHref" class="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm"><ArrowLeft class="size-4" /> Kembali ke halaman masuk</a>
  </div>
</template>
